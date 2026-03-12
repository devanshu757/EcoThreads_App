package com.ecoththreads.repository;

import com.ecoththreads.model.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

public class InMemoryRepo {

 public static Map<String, GarmentItem> items
   = new ConcurrentHashMap<>();

 public static Map<String, OMSOrder> orders
   = new ConcurrentHashMap<>();

 public static Map<String, UserProfile> profiles
   = new ConcurrentHashMap<>();

 public static Map<String, SwapRequest> swaps
   = new ConcurrentHashMap<>();

 public static Map<String, DonationPickup> pickups
   = new ConcurrentHashMap<>();

 public static String nextId() {
   return UUID.randomUUID().toString();
 }
}
