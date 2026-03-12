package com.ecoththreads.service;

import com.ecoththreads.model.GarmentItem;
import com.ecoththreads.repository.InMemoryRepo;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Map;

@Service
public class ItemService {

    public GarmentItem create(GarmentItem i) {
        InMemoryRepo.items.put(i.getId(), i);
        return i;
    }

    public Map<String, GarmentItem> all() {
        return InMemoryRepo.items;
    }

    public GarmentItem find(String id) {
        return InMemoryRepo.items.get(id);
    }

    public Collection<GarmentItem> allList() {
        return InMemoryRepo.items.values();
    }
}
