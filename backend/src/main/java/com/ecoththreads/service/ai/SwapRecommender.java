package com.ecoththreads.service.ai;

import org.springframework.stereotype.Service;

@Service
public class SwapRecommender {

    public boolean isEligible(int ecoScore) {
        return ecoScore > 60;
    }
}
