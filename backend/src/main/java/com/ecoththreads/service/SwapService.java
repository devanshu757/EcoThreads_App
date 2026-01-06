package com.ecothtthreads.service;

import com.ecothtthreads.model.SwapRequest;
import com.ecothtthreads.repository.InMemoryRepo;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class SwapService {

    public SwapRequest request(SwapRequest r) {

        GarmentItem item =
            InMemoryRepo.items.get(r.getItemId());

        if (item == null || !item.isSwapable())
            throw new IllegalStateException("Item not swapable");

        InMemoryRepo.swaps.put(r.getId(), r);
        return r;
    }

    public Map<String, SwapRequest> all() {
        return InMemoryRepo.swaps;
    }
}
