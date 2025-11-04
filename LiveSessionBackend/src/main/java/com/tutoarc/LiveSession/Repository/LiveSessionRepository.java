package com.tutoarc.LiveSession.Repository;

import com.tutoarc.LiveSession.Entity.LiveSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LiveSessionRepository extends JpaRepository<LiveSession, Long> {
    Optional<LiveSession> findByUniqueId(String uniqueId);
}