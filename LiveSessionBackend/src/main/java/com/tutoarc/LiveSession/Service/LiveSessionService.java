package com.tutoarc.LiveSession.Service;

import com.tutoarc.LiveSession.Entity.LiveSession;
import com.tutoarc.LiveSession.Repository.LiveSessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;
@Service
public class LiveSessionService {



    @Autowired
    private  LiveSessionRepository repo;

    public LiveSession createSession(String type, String baseWatchUrl) {
        LiveSession s = new LiveSession();
        s.setType(type);
        String uniqueId = UUID.randomUUID().toString();
        s.setUniqueId(uniqueId);

        s.setUserurl(baseWatchUrl + "/" + uniqueId);


        return repo.save(s);
    }

    public LiveSession getSessionByUniqueId(String uniqueId) {
        return repo.findByUniqueId(uniqueId).orElse(null);
    }
}
