package com.ecothtthreads.service;

import com.ecothtthreads.model.OMSOrder;
import com.ecothtthreads.repository.InMemoryRepo;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class OrderService {

    public OMSOrder create(OMSOrder o) {

        if (InMemoryRepo.items.get(o.getItemId()) == null)
            throw new IllegalStateException("Item not found");

        o.validate();
        InMemoryRepo.orders.put(o.getId(), o);
        return o;
    }

    public Map<String, OMSOrder> all() {
        return InMemoryRepo.orders;
    }
}
