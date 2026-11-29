package se.yrgo.datagatherer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DatagathererApplication {
    private static final int port = 9000;
    public static String serverUrl = "http://localhost:" + port;

    public static void main(String[] args) {
        SpringApplication.run(DatagathererApplication.class, args);
    }

}
