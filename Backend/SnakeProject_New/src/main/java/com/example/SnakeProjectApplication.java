package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class SnakeProjectApplication {

	public static void main(String[] args) {
		SpringApplication.run(SnakeProjectApplication.class, args);
	}

}
