package se.yrgo.UserService.security;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;

import se.yrgo.UserService.domain.User;

@Component
public class SessionManager {

    private final Map<String, Long> sessions = new ConcurrentHashMap<>();

    public String createSession(User user) {
        String sessionId = UUID.randomUUID().toString();
        sessions.put(sessionId, user.getId());
        return sessionId;
    }

    public Optional<Long> getUserId(String sessionId) {
        return Optional.ofNullable(sessions.get(sessionId));
    }

    public void invalidateSession(String sessionId) {
        sessions.remove(sessionId);
    }
}