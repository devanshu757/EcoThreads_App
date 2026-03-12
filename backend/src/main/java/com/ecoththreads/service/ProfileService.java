package com.ecoththreads.service;

import com.ecoththreads.model.UserProfile;
import com.ecoththreads.repository.InMemoryRepo;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class ProfileService {

    public UserProfile create(UserProfile p) {
        InMemoryRepo.profiles.put(p.getId(), p);
        return p;
    }

    public Map<String, UserProfile> all() {
        return InMemoryRepo.profiles;
    }
}
