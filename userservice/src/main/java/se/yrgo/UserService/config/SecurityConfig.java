package se.yrgo.UserService.config;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class SecurityConfig {

    private static BCryptPasswordEncoder passwordEncrypter = new BCryptPasswordEncoder();

    public static String hashPassword(String password){
        return passwordEncrypter.encode(password);
    }

    public static boolean matchPassword(String nonHashPassword, String hashedPassword){
        return passwordEncrypter.matches(nonHashPassword, hashedPassword);
    }
}