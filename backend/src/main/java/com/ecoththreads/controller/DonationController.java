package com.ecoththreads.controller;

import com.ecoththreads.model.DonationPickup;
import com.ecoththreads.repository.InMemoryRepo;
import com.ecoththreads.service.DonationService;

import org.springframework.web.bind.annotation.*;
import java.util.Collection;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/donation")
public class DonationController {

  private final DonationService donationService;

  public DonationController(DonationService donationService) {
    this.donationService = donationService;
  }

  @PostMapping("/schedule")
  public DonationPickup schedule(
     @RequestParam String itemId,
     @RequestParam String ngo,
     @RequestParam String ownerId) {

     return donationService.schedule(itemId, ngo, ownerId);
  }

  @GetMapping("/all")
  public Collection<DonationPickup> all() {
    return InMemoryRepo.pickups.values();
  }
}
