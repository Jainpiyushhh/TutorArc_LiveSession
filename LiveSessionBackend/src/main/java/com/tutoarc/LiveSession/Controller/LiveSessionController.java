package com.tutoarc.LiveSession.Controller;

import com.tutoarc.LiveSession.Entity.LiveSession;
import com.tutoarc.LiveSession.Service.LiveSessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/sessions")
public class LiveSessionController {

    @Autowired
    private LiveSessionService service;

    public static class CreateReq {
        public String type;

    }

    @PostMapping
    public ResponseEntity<LiveSession> create(@RequestBody CreateReq req) {
        if (req.type == null || req.type.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "type required");
        }

        String baseWatchUrl = "http://localhost:5173/session";
        LiveSession session = service.createSession(req.type, baseWatchUrl);
        return ResponseEntity.status(HttpStatus.CREATED).body(session);
    }

    @GetMapping("/{uniqueId}")
    public ResponseEntity<LiveSession> getByUniqueId(@PathVariable String uniqueId) {
        LiveSession s = service.getSessionByUniqueId(uniqueId);
        if (s == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(s);
    }



}
