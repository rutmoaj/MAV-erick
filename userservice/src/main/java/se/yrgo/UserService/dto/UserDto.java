package se.yrgo.UserService.dto;

import java.util.List;
import java.util.Set;

import org.jspecify.annotations.Nullable;

import se.yrgo.UserService.domain.User;

public record UserDto (
    Long id,
    String name,
    String username,
    Set<String> favouriteSongs) {
    
    public static UserDto createUserDto(User u){
        return new UserDto(
            u.getId(),
            u.getName(), 
            u.getUsername(), 
            u.getFavouriteSongs());
    }
}
