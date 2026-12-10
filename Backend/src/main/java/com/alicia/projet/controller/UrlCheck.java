package com.alicia.projet.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class UrlCheck implements CommandLineRunner {

    @Value("${spring.datasource.url}")
    private String url;

    @Override
    public void run(String... args) {
        System.out.println(">>> URL utilisée : " + url);
    }
}