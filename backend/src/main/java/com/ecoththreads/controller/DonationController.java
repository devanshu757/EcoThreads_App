package com.ecothtthreads.controller;

import org.springframework.web.bind.annotation.*;

import com.ecothtthreads.model.DonationPickup;
import com.ecothtthreads.repository.InMemoryRepo;

@RestController
@RequestMapping("/donation")
public class DonationController {

  @PostMapping("/schedule")
  public DonationPickup schedule(
     @RequestParam String itemId,
     @RequestParam String ngo,
     @RequestParam String ownerId){

     DonationPickup p =
       new DonationPickup(InMemoryRepo.nextId(),
                          itemId,
                          ownerId);

     InMemoryRepo.pickups.put(p.getId(),p);
     return p;
  }

}
