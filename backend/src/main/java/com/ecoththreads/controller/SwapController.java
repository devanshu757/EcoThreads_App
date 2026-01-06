package com.ecothtthreads.controller;

import org.springframework.web.bind.annotation.*;

import com.ecothtthreads.model.SwapRequest;
import com.ecothtthreads.repository.InMemoryRepo;

@RestController
@RequestMapping("/swap")
public class SwapController {

    @PostMapping("/request")
    public SwapRequest request(
      @RequestParam String itemId,
      @RequestParam String offeredId,
      @RequestParam String requesterId){

      SwapRequest r =
        new SwapRequest(InMemoryRepo.nextId(),
                        itemId,
                        requesterId);

      InMemoryRepo.swaps.put(r.getId(),r);
      return r;
    }

}
