package com.zazzlesalon.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        registry.addViewController("/").setViewName("forward:/home/home.html");
        registry.addViewController("/home").setViewName("forward:/home/home.html");
        registry.addViewController("/appointment").setViewName("forward:/appointment/appointment.html");
    }
}
