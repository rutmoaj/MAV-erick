package se.yrgo.UserService.security;

import org.springframework.stereotype.Component;
import org.springframework.web.cors.CorsUtils;
import org.springframework.web.servlet.HandlerInterceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import se.yrgo.UserService.domain.User;

@Component
public class BasicAuthInterceptor implements HandlerInterceptor {
    private final SessionManager sessionManager;

    public BasicAuthInterceptor(SessionManager sessionManager) {
        this.sessionManager = sessionManager;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        if (CorsUtils.isPreFlightRequest(request)) {
            return true;
        }

        Long userId = sessionManager.getUserId(request.getHeader("sessionId")).orElse(null);
        if (userId != null) {
            request.setAttribute("userId", userId);
            return true;
        }
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        return false;
    }
}