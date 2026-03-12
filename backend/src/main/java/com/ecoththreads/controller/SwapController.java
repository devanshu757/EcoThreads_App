package com.ecoththreads.controller;

import com.ecoththreads.model.SwapRequest;
import com.ecoththreads.repository.InMemoryRepo;
import com.ecoththreads.service.SwapService;

import org.springframework.web.bind.annotation.*;
import java.util.Collection;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/swap")
public class SwapController {

    private final SwapService swapService;

    public SwapController(SwapService swapService) {
        this.swapService = swapService;
    }

    @PostMapping("/request")
    public SwapRequest request(
      @RequestParam String itemId,
      @RequestParam String offeredId,
      @RequestParam String requesterId) {

      SwapRequest r = new SwapRequest(
        InMemoryRepo.nextId(),
        itemId,
        offeredId,
        requesterId
      );

      return swapService.request(r);
    }

    @GetMapping("/all")
    public Collection<SwapRequest> all() {
        return InMemoryRepo.swaps.values();
    }
}
