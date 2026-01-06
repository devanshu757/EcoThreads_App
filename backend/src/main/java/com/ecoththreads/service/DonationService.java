package com.ecothtthreads.service;

import com.ecothtthreads.model.DonationPickup;
import com.ecothtthreads.model.GarmentItem;
import com.ecothtthreads.repository.InMemoryRepo;

import org.springframework.stereotype.Service;
import java.util.Map;

@Service
public class DonationService {

    public DonationPickup schedule(
        String itemId,
        String ngo,
        String ownerId) {

        GarmentItem i =
          InMemoryRepo.items.get(itemId);

        if (i == null)
          throw new IllegalStateException(
            "Item not found");

        DonationPickup p =
          new DonationPickup(
            InMemoryRepo.nextId(),
            itemId,
            ownerId
          );

        i.markDonated();
        InMemoryRepo.pickups.put(p.getId(), p);

        return p;
    }

    public Map<String, DonationPickup> all() {
        return InMemoryRepo.pickups;
    }
}
