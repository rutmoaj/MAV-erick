package se.yrgo.UserService.controllers;

import java.util.Map;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;
import se.yrgo.UserService.data.UserRepository;
import se.yrgo.UserService.domain.User;
import se.yrgo.UserService.dto.ChangePasswordRequest;
import se.yrgo.UserService.dto.LoginRequest;
import se.yrgo.UserService.dto.RegisterRequest;
import se.yrgo.UserService.dto.SessionIdDto;
import se.yrgo.UserService.dto.UserDto;
import se.yrgo.UserService.security.SessionManager;

// @CrossOrigin(origins = "*")
@RestController
@RequestMapping("/user")
public class UserController {
    private final UserRepository data;
    private final PasswordEncoder encoder;
    private final SessionManager sessionManager;

    public UserController(UserRepository data, PasswordEncoder encoder, SessionManager sessionManager) {
        this.data = data;
        this.encoder = encoder;
        this.sessionManager = sessionManager;
    }

    @PostMapping("/register")
    public ResponseEntity<SessionIdDto> register(@Valid @RequestBody RegisterRequest req) {
        System.out.println("/REGISTER POST");

        User preExistingUser = data.findByUsername(req.username()).orElse(null);

        if (preExistingUser != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

       User user = new User(req.name(), req.username(), req.password());

       data.save(user);

       String sessionId = sessionManager.createSession(user);

       return ResponseEntity.ok(new SessionIdDto(sessionId));
    }

    @PostMapping("/login")
    public ResponseEntity<SessionIdDto> login(@Valid @RequestBody LoginRequest req){
        System.out.println("login POST");

        User user = data.findByUsername(req.username()).orElse(null);
        
        if (user == null || !user.getPassword().equals(req.password())) {
            return ResponseEntity.badRequest().build();
        }

        SessionIdDto sessionId = new SessionIdDto(sessionManager.createSession(user));

        return ResponseEntity.ok(sessionId);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@RequestHeader("sessionId") String sessionId){
        sessionManager.invalidateSession(sessionId);

        return ResponseEntity.ok().build();
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestHeader("sessionId") String sessionId) {
        
        System.out.println("/me GET");
        Long userId = sessionManager.getUserId(sessionId);
         if (userId == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Invalid session"));
        }

        User user = data.findById(userId).orElse(null);

        if (user == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Invalid session"));
        }

        return ResponseEntity.ok(UserDto.createUserDto(user));
    }

    // @PutMapping("/change-password")
    // public ResponseEntity<UserDto> changePassword(
    //         @RequestAttribute("userId") Long userId,
    //         @Valid @RequestBody ChangePasswordRequest req) {

    //     User user = data.findById(userId)
    //             .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

    //     user.setPassword(encoder.encode(req.newPassword()));
    //     data.save(user);

    //     return ResponseEntity.noContent().build();
    // }

    @GetMapping("/favourite-songs")
    public ResponseEntity<?> showFavouriteSongs(@RequestHeader("sessionId") String sessionId) {
        
        Long userId = sessionManager.getUserId(sessionId);
        if (userId == null) {
            return ResponseEntity.status(401)
            .body(Map.of("message", "Invalid session"));
        }

        User user = data.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

        return ResponseEntity.ok(user.getFavouriteSongs());
    }

    @PutMapping("/favourite-songs/{songId}")
    public ResponseEntity<?> addFavouriteSong(@RequestHeader("sessionId") String sessionId, @PathVariable String songId) {
         Long userId = sessionManager.getUserId(sessionId);
        if (userId == null) {
            return ResponseEntity.status(401)
            .body(Map.of("message", "Invalid session"));
        }
        
        User user = data.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

        user.getFavouriteSongs().add(songId);

        data.save(user);

        return ResponseEntity.ok(UserDto.createUserDto(user));
    }

    @DeleteMapping("/favourite-songs/{songId}")
    public ResponseEntity<?> deleteFavouriteSong(@RequestHeader("sessionId") String sessionId, @PathVariable String songId) {
         Long userId = sessionManager.getUserId(sessionId);
        if (userId == null) {
            return ResponseEntity.status(401)
            .body(Map.of("message", "Invalid session"));
        }
        
        User user = data.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

        user.getFavouriteSongs().remove(songId);

        data.save(user);

        return ResponseEntity.ok(UserDto.createUserDto(user));
    }
}