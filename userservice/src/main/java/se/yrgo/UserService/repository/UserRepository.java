package se.yrgo.UserService.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import se.yrgo.UserService.domain.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    boolean existsByUsername(String username);
}
