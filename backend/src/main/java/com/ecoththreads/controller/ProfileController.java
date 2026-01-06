package com.ecoththreads.controller;

import com.ecoththreads.model.UserProfile;
import com.ecoththreads.repository.InMemoryRepo;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/profile")

public class ProfileController {

 @PostMapping("/create")
 public UserProfile create(
     @RequestParam String name,
     @RequestParam String location) {

   UserProfile p =
     new UserProfile(
       InMemoryRepo.nextId(),
       name,
       location
     );

   InMemoryRepo.profiles.put(p.getId(), p);
   return p;
 }

 @GetMapping("/all")
 public Map<String, UserProfile> all() {
   return InMemoryRepo.profiles;
 }
}
