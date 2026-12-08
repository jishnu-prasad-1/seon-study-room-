using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Diagnostics;
using System.Collections.Generic;
using Microsoft.Win32;

namespace SeonStudyRoom
{
    class Program
    {
        private static HttpListener _listener;
        private static string _baseDir;
        private static string _dataDir;
        private static string _stateFile;
        private static bool _running = true;
        private static Process _syncServerProcess = null;

        private static void Log(string msg)
        {
            try
            {
                string dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "SeonStudyRoom");
                if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);
                string logFile = Path.Combine(dir, "launcher.log");
                File.AppendAllText(logFile, string.Format("[{0:yyyy-MM-dd HH:mm:ss.fff}] {1}\r\n", DateTime.Now, msg));
            }
            catch { }
        }

        private static string ResolveNodePath()
        {
            string[] candidates = new string[]
            {
                @"C:\Users\LENOVO\AppData\Local\OpenAI\Codex\runtimes\cua_node\cd454f7c85348168\bin\node.exe",
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"nodejs\node.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"nodejs\node.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Programs\node\node.exe")
            };
            foreach (var c in candidates)
            {
                try { if (File.Exists(c)) return c; } catch { }
            }
            return "node";
        }

        private static void EnsureSyncServerRunning()
        {
            try
            {
                using (var tcp = new TcpClient())
                {
                    var result = tcp.BeginConnect("127.0.0.1", 3000, null, null);
                    bool success = result.AsyncWaitHandle.WaitOne(400);
                    if (success && tcp.Connected)
                    {
                        tcp.EndConnect(result);
                        return;
                    }
                }
            }
            catch { }

            try
            {
                string serverJs = Path.Combine(_baseDir, "server.js");
                if (File.Exists(serverJs))
                {
                    string nodeExe = ResolveNodePath();
                    var psi = new ProcessStartInfo
                    {
                        FileName = nodeExe,
                        Arguments = "\"" + serverJs + "\"",
                        WorkingDirectory = _baseDir,
                        CreateNoWindow = true,
                        UseShellExecute = false,
                        WindowStyle = ProcessWindowStyle.Hidden
                    };
                    _syncServerProcess = Process.Start(psi);
                    Log("Started node sync server via " + nodeExe);
                    Thread.Sleep(800);
                }
            }
            catch (Exception ex)
            {
                Log("Error starting sync server: " + ex.Message);
            }
        }

        private static string GetLocalIpAddress()
        {
            try
            {
                var host = Dns.GetHostEntry(Dns.GetHostName());
                foreach (var ip in host.AddressList)
                {
                    if (ip.AddressFamily == AddressFamily.InterNetwork && !IPAddress.IsLoopback(ip))
                    {
                        string s = ip.ToString();
                        if (s.StartsWith("192.168.") || s.StartsWith("10.") || s.StartsWith("172."))
                        {
                            return s;
                        }
                    }
                }
                foreach (var ip in host.AddressList)
                {
                    if (ip.AddressFamily == AddressFamily.InterNetwork && !IPAddress.IsLoopback(ip))
                    {
                        return ip.ToString();
                    }
                }
            }
            catch { }
            return "127.0.0.1";
        }

        private static readonly Dictionary<string, string> MimeTypes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            { ".html", "text/html; charset=utf-8" },
            { ".htm",  "text/html; charset=utf-8" },
            { ".css",  "text/css; charset=utf-8" },
            { ".js",   "application/javascript; charset=utf-8" },
            { ".json", "application/json; charset=utf-8" },
            { ".png",  "image/png" },
            { ".jpg",  "image/jpeg" },
            { ".jpeg", "image/jpeg" },
            { ".gif",  "image/gif" },
            { ".ico",  "image/x-icon" },
            { ".svg",  "image/svg+xml" },
            { ".woff", "font/woff" },
            { ".woff2","font/woff2" },
            { ".ttf",  "font/ttf" },
            { ".txt",  "text/plain; charset=utf-8" }
        };

        [STAThread]
        static void Main(string[] args)
        {
            _baseDir = AppDomain.CurrentDomain.BaseDirectory;
            _dataDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "SeonStudyRoom");
            _stateFile = Path.Combine(_dataDir, "local_state.json");

            Log("Launcher started. Args: " + string.Join(" ", args));

            bool isFirstInstance;
            using (var mutex = new Mutex(true, "SeonStudyRoom_App_Mutex_SingleInstance", out isFirstInstance))
            {
                if (!isFirstInstance)
                {
                    Log("Another instance already running. Ensuring sync server is alive...");
                    EnsureSyncServerRunning();
                    try
                    {
                        bool dummy;
                        LaunchDedicatedAppWindow("http://127.0.0.1:3000/", out dummy);
                    }
                    catch (Exception ex)
                    {
                        Log("Error launching Firefox on existing instance: " + ex.Message);
                    }
                    return;
                }

                try
                {
                    if (!Directory.Exists(_dataDir))
                    {
                        Directory.CreateDirectory(_dataDir);
                    }
                }
                catch { }

                Log("Starting sync server...");
                EnsureSyncServerRunning();

                int port = GetFreePort();
                StartServer(port);

                string serverUrl = "http://127.0.0.1:3000/";
                Log("Launching Firefox window for " + serverUrl);
                bool isFirefox;
                Process browserProc = LaunchDedicatedAppWindow(serverUrl, out isFirefox);

                if (isFirefox)
                {
                    Log("Firefox launched successfully for " + serverUrl + ". Keeping background server alive.");
                    while (_running)
                    {
                        EnsureSyncServerRunning();
                        Thread.Sleep(2000);
                    }
                }
                else if (browserProc != null)
                {
                    Log("Dedicated non-Firefox browser process running. Waiting for exit...");
                    browserProc.WaitForExit();
                }
                else
                {
                    Log("Browser process detached. Keeping background server alive.");
                    while (_running)
                    {
                        Thread.Sleep(1000);
                    }
                }

                Log("Stopping server...");
                StopServer();
            }
        }

        private static int GetFreePort()
        {
            try
            {
                var tcp = new TcpListener(IPAddress.Loopback, 0);
                tcp.Start();
                int port = ((IPEndPoint)tcp.LocalEndpoint).Port;
                tcp.Stop();
                return port;
            }
            catch
            {
                return 47291;
            }
        }

        private static void StartServer(int port)
        {
            _listener = new HttpListener();
            _listener.Prefixes.Add(string.Format("http://127.0.0.1:{0}/", port));
            _listener.Start();

            var serverThread = new Thread(() =>
            {
                while (_running && _listener.IsListening)
                {
                    try
                    {
                        var context = _listener.GetContext();
                        ThreadPool.QueueUserWorkItem((c) => HandleRequest((HttpListenerContext)c), context);
                    }
                    catch (HttpListenerException)
                    {
                        break;
                    }
                    catch (Exception)
                    {
                        // Transient server error
                    }
                }
            })
            {
                IsBackground = true
            };

            serverThread.Start();
        }

        private static void StopServer()
        {
            _running = false;
            try
            {
                if (_syncServerProcess != null && !_syncServerProcess.HasExited)
                {
                    _syncServerProcess.Kill();
                }
            }
            catch { }
            try
            {
                if (_listener != null && _listener.IsListening)
                {
                    _listener.Stop();
                    _listener.Close();
                }
            }
            catch { }
        }

        private static void HandleRequest(HttpListenerContext context)
        {
            var req = context.Request;
            var res = context.Response;

            res.Headers.Add("Access-Control-Allow-Origin", "*");
            res.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
            res.Headers.Add("Access-Control-Allow-Headers", "Content-Type");

            if (req.HttpMethod == "OPTIONS")
            {
                res.StatusCode = 204;
                res.Close();
                return;
            }

            string rawPath = req.Url.AbsolutePath;

            // API: Graceful Shutdown
            if (rawPath.Equals("/api/shutdown", StringComparison.OrdinalIgnoreCase))
            {
                try
                {
                    byte[] ok = Encoding.UTF8.GetBytes("{\"status\":\"shutting_down\"}");
                    res.ContentType = "application/json";
                    res.StatusCode = 200;
                    res.OutputStream.Write(ok, 0, ok.Length);
                }
                catch { }
                finally
                {
                    res.Close();
                }
                new Thread(() => {
                    Thread.Sleep(300);
                    StopServer();
                }) { IsBackground = true }.Start();
                return;
            }

            // API: Network Info for QR Code & Pairing
            if (rawPath.Equals("/api/network-info", StringComparison.OrdinalIgnoreCase) && req.HttpMethod == "GET")
            {
                try
                {
                    string localIp = GetLocalIpAddress();
                    string json = string.Format("{{\"localIp\":\"{0}\",\"port\":3000,\"syncUrl\":\"http://{0}:3000\",\"hostname\":\"{1}\",\"deviceName\":\"Laptop\"}}", localIp, Environment.MachineName);
                    byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
                    res.ContentType = "application/json";
                    res.StatusCode = 200;
                    res.OutputStream.Write(jsonBytes, 0, jsonBytes.Length);
                }
                catch (Exception ex)
                {
                    byte[] errBytes = Encoding.UTF8.GetBytes("{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}");
                    res.ContentType = "application/json";
                    res.StatusCode = 500;
                    res.OutputStream.Write(errBytes, 0, errBytes.Length);
                }
                finally
                {
                    res.Close();
                }
                return;
            }

            // API: Save state locally to disk
            if (rawPath.Equals("/api/save-state", StringComparison.OrdinalIgnoreCase) && req.HttpMethod == "POST")
            {
                try
                {
                    using (var reader = new StreamReader(req.InputStream, req.ContentEncoding))
                    {
                        string body = reader.ReadToEnd();
                        if (!string.IsNullOrEmpty(body))
                        {
                            bool isDefaultBlank = body.Contains("\"name\":\"Scholar\"") && body.Contains("\"movies\":[]");
                            bool existingHasData = File.Exists(_stateFile) && File.ReadAllText(_stateFile, Encoding.UTF8).Contains("\"Seon\"");
                            if (!isDefaultBlank || !existingHasData)
                            {
                                if (File.Exists(_stateFile))
                                {
                                    try { File.Copy(_stateFile, _stateFile + ".backup", true); } catch {}
                                }
                                File.WriteAllText(_stateFile, body, Encoding.UTF8);
                            }
                        }
                    }

                    byte[] okBytes = Encoding.UTF8.GetBytes("{\"status\":\"saved\"}");
                    res.ContentType = "application/json";
                    res.StatusCode = 200;
                    res.OutputStream.Write(okBytes, 0, okBytes.Length);
                }
                catch (Exception ex)
                {
                    byte[] errBytes = Encoding.UTF8.GetBytes("{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}");
                    res.ContentType = "application/json";
                    res.StatusCode = 500;
                    res.OutputStream.Write(errBytes, 0, errBytes.Length);
                }
                finally
                {
                    res.Close();
                }
                return;
            }

            // API: Load state locally from disk
            if (rawPath.Equals("/api/load-state", StringComparison.OrdinalIgnoreCase) && req.HttpMethod == "GET")
            {
                try
                {
                    if (File.Exists(_stateFile))
                    {
                        byte[] fileBytes = File.ReadAllBytes(_stateFile);
                        res.ContentType = "application/json; charset=utf-8";
                        res.StatusCode = 200;
                        res.OutputStream.Write(fileBytes, 0, fileBytes.Length);
                    }
                    else
                    {
                        byte[] emptyBytes = Encoding.UTF8.GetBytes("{\"empty\":true}");
                        res.ContentType = "application/json";
                        res.StatusCode = 200;
                        res.OutputStream.Write(emptyBytes, 0, emptyBytes.Length);
                    }
                }
                catch (Exception ex)
                {
                    byte[] errBytes = Encoding.UTF8.GetBytes("{\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}");
                    res.ContentType = "application/json";
                    res.StatusCode = 500;
                    res.OutputStream.Write(errBytes, 0, errBytes.Length);
                }
                finally
                {
                    res.Close();
                }
                return;
            }

            // API: Movie Search proxy
            if (rawPath.Equals("/api/movie-search", StringComparison.OrdinalIgnoreCase) && req.HttpMethod == "GET")
            {
                try
                {
                    string q = req.QueryString["q"] ?? "";
                    q = q.Trim();
                    if (string.IsNullOrEmpty(q))
                    {
                        byte[] emptyBytes = Encoding.UTF8.GetBytes("{\"results\":[]}");
                        res.ContentType = "application/json; charset=utf-8";
                        res.StatusCode = 200;
                        res.OutputStream.Write(emptyBytes, 0, emptyBytes.Length);
                    }
                    else
                    {
                        string json = null;
                        try
                        {
                            using (var wc = new WebClient())
                            {
                                wc.Encoding = Encoding.UTF8;
                                json = wc.DownloadString(string.Format("http://127.0.0.1:3000/api/movie-search?q={0}", Uri.EscapeDataString(q)));
                            }
                        }
                        catch { }

                        if (string.IsNullOrEmpty(json))
                        {
                            try
                            {
                                string cleanQ = System.Text.RegularExpressions.Regex.Replace(q.ToLowerInvariant(), @"[^a-z0-9]", "");
                                char firstChar = cleanQ.Length > 0 ? cleanQ[0] : 'a';
                                string imdbUrl = string.Format("https://v3.sg.media-imdb.com/suggestion/titles/{0}/{1}.json", firstChar, Uri.EscapeDataString(cleanQ));
                                using (var wc = new WebClient())
                                {
                                    wc.Headers.Add("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)");
                                    wc.Encoding = Encoding.UTF8;
                                    json = wc.DownloadString(imdbUrl);
                                }
                            }
                            catch { }
                        }

                        if (!string.IsNullOrEmpty(json))
                        {
                            byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
                            res.ContentType = "application/json; charset=utf-8";
                            res.StatusCode = 200;
                            res.OutputStream.Write(jsonBytes, 0, jsonBytes.Length);
                        }
                        else
                        {
                            byte[] emptyBytes = Encoding.UTF8.GetBytes("{\"results\":[]}");
                            res.ContentType = "application/json; charset=utf-8";
                            res.StatusCode = 200;
                            res.OutputStream.Write(emptyBytes, 0, emptyBytes.Length);
                        }
                    }
                }
                catch (Exception ex)
                {
                    byte[] errBytes = Encoding.UTF8.GetBytes("{\"error\":\"" + ex.Message.Replace("\"", "'") + "\",\"results\":[]}");
                    res.ContentType = "application/json; charset=utf-8";
                    res.StatusCode = 200;
                    res.OutputStream.Write(errBytes, 0, errBytes.Length);
                }
                finally
                {
                    res.Close();
                }
                return;
            }

            // API: Movie Details proxy
            if (rawPath.Equals("/api/movie-details", StringComparison.OrdinalIgnoreCase) && req.HttpMethod == "GET")
            {
                try
                {
                    string title = req.QueryString["title"] ?? "";
                    title = title.Trim();
                    if (string.IsNullOrEmpty(title))
                    {
                        byte[] notFound = Encoding.UTF8.GetBytes("{\"found\":false}");
                        res.ContentType = "application/json; charset=utf-8";
                        res.StatusCode = 200;
                        res.OutputStream.Write(notFound, 0, notFound.Length);
                    }
                    else
                    {
                        string json = null;
                        try
                        {
                            using (var wc = new WebClient())
                            {
                                wc.Headers.Add("User-Agent", "SeonStudyRoomApp/1.0 (studyroom@app.local)");
                                wc.Encoding = Encoding.UTF8;
                                string searchUrl = string.Format("https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch={0}&format=json&origin=*", Uri.EscapeDataString(title + " film"));
                                json = wc.DownloadString(searchUrl);
                            }
                        }
                        catch { }

                        if (!string.IsNullOrEmpty(json))
                        {
                            byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
                            res.ContentType = "application/json; charset=utf-8";
                            res.StatusCode = 200;
                            res.OutputStream.Write(jsonBytes, 0, jsonBytes.Length);
                        }
                        else
                        {
                            byte[] emptyRes = Encoding.UTF8.GetBytes("{\"found\":false}");
                            res.ContentType = "application/json; charset=utf-8";
                            res.StatusCode = 200;
                            res.OutputStream.Write(emptyRes, 0, emptyRes.Length);
                        }
                    }
                }
                catch (Exception ex)
                {
                    byte[] errBytes = Encoding.UTF8.GetBytes("{\"found\":false,\"error\":\"" + ex.Message.Replace("\"", "'") + "\"}");
                    res.ContentType = "application/json; charset=utf-8";
                    res.StatusCode = 200;
                    res.OutputStream.Write(errBytes, 0, errBytes.Length);
                }
                finally
                {
                    res.Close();
                }
                return;
            }

            // Static file serving
            if (string.IsNullOrEmpty(rawPath) || rawPath == "/")
            {
                rawPath = "/index.html";
            }

            string relativePath = Uri.UnescapeDataString(rawPath).TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
            string filePath = Path.Combine(_baseDir, relativePath);

            if (!File.Exists(filePath))
            {
                res.StatusCode = 404;
                byte[] notFound = Encoding.UTF8.GetBytes("404 Not Found");
                res.ContentType = "text/plain";
                res.OutputStream.Write(notFound, 0, notFound.Length);
                res.Close();
                return;
            }

            // API: Movie Search proxy
            if (rawPath.Equals("/api/movie-search", StringComparison.OrdinalIgnoreCase) && req.HttpMethod == "GET")
            {
                try
                {
                    string q = req.QueryString["q"] ?? "";
                    q = q.Trim();
                    if (string.IsNullOrEmpty(q))
                    {
                        byte[] emptyBytes = Encoding.UTF8.GetBytes("{\"results\":[]}");
                        res.ContentType = "application/json; charset=utf-8";
                        res.StatusCode = 200;
                        res.OutputStream.Write(emptyBytes, 0, emptyBytes.Length);
                    }
                    else
                    {
                        string json = null;
                        // Try local node server on port 3000 first
                        try
                        {
                            using (var wc = new WebClient())
                            {
                                wc.Encoding = Encoding.UTF8;
                                json = wc.DownloadString(string.Format("http://127.0.0.1:3000/api/movie-search?q={0}", Uri.EscapeDataString(q)));
                            }
                        }
                        catch { }

                        // Fallback to direct IMDb titles query
                        if (string.IsNullOrEmpty(json))
                        {
                            try
                            {
                                string cleanQ = System.Text.RegularExpressions.Regex.Replace(q.ToLowerInvariant(), @"[^a-z0-9]", "");
                                char firstChar = cleanQ.Length > 0 ? cleanQ[0] : 'a';
                                string imdbUrl = string.Format("https://v3.sg.media-imdb.com/suggestion/titles/{0}/{1}.json", firstChar, Uri.EscapeDataString(cleanQ));
                                using (var wc = new WebClient())
                                {
                                    wc.Headers.Add("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)");
                                    wc.Encoding = Encoding.UTF8;
                                    json = wc.DownloadString(imdbUrl);
                                }
                            }
                            catch { }
                        }

                        if (!string.IsNullOrEmpty(json))
                        {
                            byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
                            res.ContentType = "application/json; charset=utf-8";
                            res.StatusCode = 200;
                            res.OutputStream.Write(jsonBytes, 0, jsonBytes.Length);
                        }
                        else
                        {
                            byte[] emptyBytes = Encoding.UTF8.GetBytes("{\"results\":[]}");
                            res.ContentType = "application/json; charset=utf-8";
                            res.StatusCode = 200;
                            res.OutputStream.Write(emptyBytes, 0, emptyBytes.Length);
                        }
                    }
                }
                catch (Exception ex)
                {
                    byte[] errBytes = Encoding.UTF8.GetBytes("{\"error\":\"" + ex.Message.Replace("\"", "'") + "\",\"results\":[]}");
                    res.ContentType = "application/json; charset=utf-8";
                    res.StatusCode = 200;
                    res.OutputStream.Write(errBytes, 0, errBytes.Length);
                }
                finally
                {
                    res.Close();
                }
                return;
            }

            try
            {
                string ext = Path.GetExtension(filePath);
                string mime;
                if (!MimeTypes.TryGetValue(ext, out mime))
                {
                    mime = "application/octet-stream";
                }

                byte[] buffer = File.ReadAllBytes(filePath);
                res.ContentType = mime;
                res.ContentLength64 = buffer.Length;
                res.StatusCode = 200;
                res.OutputStream.Write(buffer, 0, buffer.Length);
            }
            catch (Exception ex)
            {
                res.StatusCode = 500;
                byte[] err = Encoding.UTF8.GetBytes("500 Server Error: " + ex.Message);
                res.ContentType = "text/plain";
                res.OutputStream.Write(err, 0, err.Length);
            }
            finally
            {
                res.Close();
            }
        }

        private static string GetFirefoxPath()
        {
            string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);

            // 1. WindowsApps execution alias (Windows Store / Modern Firefox on Windows 10/11)
            string winAppsPath = Path.Combine(localAppData, @"Microsoft\WindowsApps\firefox.exe");
            if (File.Exists(winAppsPath)) return winAppsPath;

            // 2. Registry App Paths (HKCU & HKLM)
            try
            {
                using (var key = Registry.CurrentUser.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\firefox.exe"))
                {
                    if (key != null)
                    {
                        object val = key.GetValue("");
                        if (val != null && File.Exists(val.ToString())) return val.ToString();
                    }
                }
            }
            catch { }

            try
            {
                using (var key = Registry.LocalMachine.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\firefox.exe"))
                {
                    if (key != null)
                    {
                        object val = key.GetValue("");
                        if (val != null && File.Exists(val.ToString())) return val.ToString();
                    }
                }
            }
            catch { }

            // 3. Standard Program Files paths
            string[] standardPaths = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Mozilla Firefox\firefox.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Mozilla Firefox\firefox.exe"),
                Path.Combine(localAppData, @"Mozilla Firefox\firefox.exe")
            };
            foreach (var p in standardPaths)
            {
                if (File.Exists(p)) return p;
            }

            return null;
        }

        private static Process LaunchDedicatedAppWindow(string url, out bool isFirefox)
        {
            isFirefox = false;
            Log("LaunchDedicatedAppWindow called for URL: " + url);
            string firefoxArgs = string.Format("-new-window \"{0}\"", url);

            // Priority 1: Mozilla Firefox directly via detected path
            string firefoxPath = GetFirefoxPath();
            Log("GetFirefoxPath returned: " + (firefoxPath ?? "null"));
            if (!string.IsNullOrEmpty(firefoxPath))
            {
                try
                {
                    var psi = new ProcessStartInfo
                    {
                        FileName = firefoxPath,
                        Arguments = firefoxArgs,
                        UseShellExecute = false
                    };
                    Log("Attempting Process.Start with " + firefoxPath);
                    var proc = Process.Start(psi);
                    if (proc != null)
                    {
                        Log("Firefox process started successfully with PID: " + proc.Id);
                        isFirefox = true;
                        return proc;
                    }
                }
                catch (Exception ex)
                {
                    Log("Process.Start failed for Firefox path: " + ex.Message);
                }
            }

            // Priority 2: Generic "firefox.exe" via ShellExecute
            try
            {
                var psi = new ProcessStartInfo
                {
                    FileName = "firefox.exe",
                    Arguments = firefoxArgs,
                    UseShellExecute = true
                };
                Log("Attempting Process.Start with 'firefox.exe' UseShellExecute=true");
                var proc = Process.Start(psi);
                if (proc != null)
                {
                    Log("Firefox started via ShellExecute. PID=" + proc.Id);
                    isFirefox = true;
                    return proc;
                }
            }
            catch (Exception ex)
            {
                Log("ShellExecute firefox.exe failed: " + ex.Message);
            }

            // Fallback Priority 3: Microsoft Edge (only if Firefox is absent)
            string profileDir = Path.Combine(_dataDir, "Profile");
            string edgeArgs = string.Format("--app=\"{0}\" --window-size=1280,820 --user-data-dir=\"{1}\" --app-id=SeonStudyRoom", url, profileDir);

            // Potential Edge executable locations
            string[] possibleEdgePaths = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Microsoft\Edge\Application\msedge.exe")
            };

            foreach (var path in possibleEdgePaths)
            {
                if (File.Exists(path))
                {
                    try
                    {
                        var psi = new ProcessStartInfo
                        {
                            FileName = path,
                            Arguments = edgeArgs,
                            UseShellExecute = false
                        };
                        return Process.Start(psi);
                    }
                    catch { }
                }
            }

            // Fallback Priority 4: Google Chrome
            string[] possibleChromePaths = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Google\Chrome\Application\chrome.exe")
            };

            foreach (var path in possibleChromePaths)
            {
                if (File.Exists(path))
                {
                    try
                    {
                        var psi = new ProcessStartInfo
                        {
                            FileName = path,
                            Arguments = edgeArgs,
                            UseShellExecute = false
                        };
                        return Process.Start(psi);
                    }
                    catch { }
                }
            }

            // Ultimate fallback: open system default browser
            try
            {
                Process.Start(url);
            }
            catch { }

            return null;
        }
    }
}

