package com.ecothtthreads.service.ai;

import org.springframework.stereotype.Service;

@Service
public class ImageAnalyzer {

    public String detectCategoryFromName(String file){

        file=file.toLowerCase();

        if(file.contains("shirt")) return "Shirt";
        if(file.contains("jean"))  return "Jeans";
        if(file.contains("jacket"))return "Jacket";

        return "Misc";
    }

}
