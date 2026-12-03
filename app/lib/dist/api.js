"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.streamVideoAnswer = exports.indexTranscript = void 0;
var API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "https://vidquery-npa6.onrender.com").replace(/\/$/, "");
function request(path, body, signal) {
    return __awaiter(this, void 0, Promise, function () {
        var response, error_1, payload, detail;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch("" + API_BASE_URL + path, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(body),
                            signal: signal
                        })];
                case 1:
                    response = _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    error_1 = _a.sent();
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        throw error_1;
                    throw new Error("Could not connect to VidQuery server. Check your internet connection and try again.");
                case 3: return [4 /*yield*/, response.json()["catch"](function () { return null; })];
                case 4:
                    payload = _a.sent();
                    if (!response.ok) {
                        detail = payload && typeof payload === "object" && "detail" in payload
                            ? String(payload.detail)
                            : "Request failed (" + response.status + ")";
                        throw new Error(detail);
                    }
                    return [2 /*return*/, payload];
            }
        });
    });
}
function indexTranscript(videoId, language) {
    if (language === void 0) { language = "en"; }
    return request("/transcript/index", {
        video_id: videoId,
        language: language
    });
}
exports.indexTranscript = indexTranscript;
// Read VidQuery SSE events and forward generated tokens as they arrive.
function streamVideoAnswer(videoId, question, callbacks, signal, sessionId, history) {
    if (history === void 0) { history = []; }
    return __awaiter(this, void 0, Promise, function () {
        var response, error_2, payload, detail, reader, decoder, buffer, completed, processEvent, _a, value, done, boundary, rawEvent;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetch(API_BASE_URL + "/chat/stream", {
                            method: "POST",
                            headers: { "Content-Type": "application/json", "Accept": "text/event-stream" },
                            body: JSON.stringify({
                                video_id: videoId,
                                question: question,
                                session_id: sessionId,
                                history: history.slice(-6),
                                contextual: true
                            }),
                            signal: signal
                        })];
                case 1:
                    response = _b.sent();
                    return [3 /*break*/, 3];
                case 2:
                    error_2 = _b.sent();
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        throw error_2;
                    throw new Error("Could not connect to VidQuery server. Check your internet connection and try again.");
                case 3:
                    if (!!response.ok) return [3 /*break*/, 5];
                    return [4 /*yield*/, response.json()["catch"](function () { return null; })];
                case 4:
                    payload = _b.sent();
                    detail = payload && typeof payload === "object" && "detail" in payload
                        ? String(payload.detail)
                        : "Request failed (" + response.status + ")";
                    throw new Error(detail);
                case 5:
                    if (!response.body)
                        throw new Error("Streaming response body unavailable.");
                    reader = response.body.getReader();
                    decoder = new TextDecoder();
                    buffer = "";
                    completed = false;
                    processEvent = function (rawEvent) {
                        var _a;
                        var dataLines = rawEvent
                            .split(/\r?\n/)
                            .filter(function (line) { return line.startsWith("data:"); })
                            .map(function (line) { return line.slice(5).replace(/^ /, ""); });
                        if (!dataLines.length)
                            return;
                        var data = dataLines.join("\n");
                        if (data === "[DONE]") {
                            completed = true;
                            return;
                        }
                        var event;
                        try {
                            event = JSON.parse(data);
                        }
                        catch (error) {
                            console.error("VIDQUERY SSE PARSE FAILURE", {
                                rawEvent: rawEvent,
                                data: data,
                                error: error
                            });
                            throw new Error("Invalid streaming event received from server.");
                        }
                        if (event.type === "token") {
                            callbacks.onToken(event.content);
                        }
                        else if (event.type === "sources") {
                            callbacks.onSources((_a = event.sources) !== null && _a !== void 0 ? _a : []);
                        }
                        else if (event.type === "done") {
                            completed = true;
                        }
                        else if (event.type === "error") {
                            throw new Error(event.detail);
                        }
                    };
                    _b.label = 6;
                case 6:
                    _b.trys.push([6, , 10, 11]);
                    _b.label = 7;
                case 7:
                    if (!true) return [3 /*break*/, 9];
                    return [4 /*yield*/, reader.read()];
                case 8:
                    _a = _b.sent(), value = _a.value, done = _a.done;
                    buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, "\n");
                    boundary = buffer.indexOf("\n\n");
                    while (boundary !== -1) {
                        rawEvent = buffer.slice(0, boundary);
                        buffer = buffer.slice(boundary + 2);
                        processEvent(rawEvent);
                        boundary = buffer.indexOf("\n\n");
                    }
                    if (done)
                        return [3 /*break*/, 9];
                    return [3 /*break*/, 7];
                case 9:
                    if (buffer.trim())
                        processEvent(buffer);
                    if (!completed)
                        throw new Error("VidQuery stream ended before completion.");
                    return [3 /*break*/, 11];
                case 10:
                    reader.releaseLock();
                    return [7 /*endfinally*/];
                case 11: return [2 /*return*/];
            }
        });
    });
}
exports.streamVideoAnswer = streamVideoAnswer;
