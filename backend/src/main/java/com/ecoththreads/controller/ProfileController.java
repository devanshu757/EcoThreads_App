package com.ecoththreads.controller;

import com.ecoththreads.model.UserProfile;
import com.ecoththreads.repository.InMemoryRepo;
import com.ecoththreads.service.ProfileService;

import org.springframework.web.bind.annotation.*;
import java.util.Collection;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/profile")
public class ProfileController {

 private final ProfileService profileService;

 public ProfileController(ProfileService profileService) {
   this.profileService = profileService;
 }

 @PostMapping("/create")
 public UserProfile create(
     @RequestParam String name,
     @RequestParam String location) {

   UserProfile p = new UserProfile(
     InMemoryRepo.nextId(),
     name,
     location
   );

   return profileService.create(p);
 }

 @GetMapping("/all")
 public Collection<UserProfile> all() {
   return InMemoryRepo.profiles.values();
 }
}
