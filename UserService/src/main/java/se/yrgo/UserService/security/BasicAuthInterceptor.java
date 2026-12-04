package se.yrgo.UserService.security;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.cors.CorsUtils;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import se.yrgo.UserService.data.UserRepository;

@Component
public class BasicAuthInterceptor implements HandlerInterceptor {
    private final UserRepository data;
    private final PasswordEncoder encoder;

    public BasicAuthInterceptor(UserRepository data, PasswordEncoder encoder) {
        this.data = data;
        this.encoder = encoder;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        if (CorsUtils.isPreFlightRequest(request)) {
            return true;
        }
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Basic ")) {
            try {
                String decoded = new String(
                        Base64.getDecoder().decode(header.substring(6)), StandardCharsets.UTF_8);
                int colon = decoded.indexOf(':');
                String username = decoded.substring(0, colon);
                String password = decoded.substring(colon + 1);

                var user = data.findByUsername(username)
                        .filter(u -> encoder.matches(password, u.getPassword()));
                if (user.isPresent()) {
                    request.setAttribute("userId", user.get().getId());
                    return true;
                }
            } catch (RuntimeException e) {
                e.printStackTrace();
            }
        }
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        return false;
    }
}