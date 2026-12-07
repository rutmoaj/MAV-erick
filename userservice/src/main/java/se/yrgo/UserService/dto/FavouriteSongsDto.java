package se.yrgo.UserService.dto;

import java.util.Set;

import se.yrgo.UserService.domain.User;

public record FavouriteSongsDto(Set<String> favouriteSongs) {
    
    public static FavouriteSongsDto createDto(User user){
        return new FavouriteSongsDto(user.getFavouriteSongs());
    }
}
