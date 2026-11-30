package se.yrgo.UserService.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import se.yrgo.UserService.security.BasicAuthInterceptor;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    private final BasicAuthInterceptor interceptor;

    public WebConfig(BasicAuthInterceptor interceptor) {
        this.interceptor = interceptor;
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(interceptor)
                .addPathPatterns("/**")
                .excludePathPatterns("/user/register", "/h2-console/**", "/error");
    }
}