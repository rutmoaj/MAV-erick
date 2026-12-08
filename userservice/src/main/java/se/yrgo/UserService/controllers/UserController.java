package se.yrgo.UserService.controllers;

import java.util.Set;

import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import se.yrgo.UserService.repository.UserRepository;
import se.yrgo.UserService.domain.User;
import se.yrgo.UserService.dto.LoginRequest;
import se.yrgo.UserService.dto.RegisterRequest;
import se.yrgo.UserService.dto.SessionIdDto;
import se.yrgo.UserService.dto.UserDto;
import se.yrgo.UserService.security.SessionManager;

@RestController
@RequestMapping("/user")
public class UserController {
    private final UserRepository data;
    private final SessionManager sessionManager;
    private static final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserController(UserRepository data, SessionManager sessionManager) {
        this.data = data;
        this.sessionManager = sessionManager;
    }

    @PostMapping("/register")
    public ResponseEntity<SessionIdDto> register(@Valid @RequestBody RegisterRequest req) {
        User preExistingUser = data.findByUsername(req.username()).orElse(null);

        if (preExistingUser != null) {
            throw new IllegalArgumentException("User already exists!");
        }

       User user = new User(req.name(), req.username(), encoder.encode(req.password()));
       data.save(user);

       String sessionId = sessionManager.createSession(user);
       return ResponseEntity.ok(new SessionIdDto(sessionId));
    }

    @PostMapping("/login")
    public ResponseEntity<SessionIdDto> login(@Valid @RequestBody LoginRequest req){
        User user = data.findByUsername(req.username())
                .orElse(null);
        
        if (user == null || !encoder.matches(req.password(), user.getHashedPassword())) {
            throw new IllegalArgumentException("Wrong login info!");
        }

        return ResponseEntity.ok(new SessionIdDto(sessionManager.createSession(user)));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@RequestHeader("sessionId") String sessionId){
        sessionManager.invalidateSession(sessionId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(@RequestHeader("sessionId") String sessionId) {
        User user = findUserFromSessionId(sessionId);
        return ResponseEntity.ok(UserDto.createUserDto(user));
    }

    @GetMapping("/favourite-songs")
    public ResponseEntity<Set<String>> showFavouriteSongs(@RequestHeader("sessionId") String sessionId) {
        User user = findUserFromSessionId(sessionId);
        return ResponseEntity.ok(user.getFavouriteSongs());
    }

    @PutMapping("/favourite-songs/{songId}")
    public ResponseEntity<UserDto> addFavouriteSong(@RequestHeader("sessionId") String sessionId, @PathVariable String songId) {
        User user = findUserFromSessionId(sessionId);
        user.getFavouriteSongs().add(songId);

        data.save(user);
        return ResponseEntity.ok(UserDto.createUserDto(user));
    }

    @DeleteMapping("/favourite-songs/{songId}")
    public ResponseEntity<UserDto> deleteFavouriteSong(@RequestHeader("sessionId") String sessionId, @PathVariable String songId) {
        User user = findUserFromSessionId(sessionId);
        user.getFavouriteSongs().remove(songId);

        data.save(user);
        return ResponseEntity.ok(UserDto.createUserDto(user));
    }

    private User findUserFromSessionId(String sessionId){
        if(sessionId == null){
            throw new IllegalArgumentException("Session id cannot be null");
        }
        Long userId = sessionManager.getUserId(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Invalid or expired session"));

        return data.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("Could not find user in database"));
    }
}