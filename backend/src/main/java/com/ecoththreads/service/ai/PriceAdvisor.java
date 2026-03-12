package com.ecoththreads.service.ai;

import org.springframework.stereotype.Service;

@Service
public class PriceAdvisor {

    public double suggestPrice(String condition) {

        return switch (condition.toLowerCase()) {
            case "new"  -> 400;
            case "good" -> 250;
            default     -> 150;
        };
    }
}
