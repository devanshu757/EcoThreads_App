package com.ecothtthreads.exception;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;

@RestControllerAdvice
public class GlobalHandler {

 @ExceptionHandler(Exception.class)
 public ResponseEntity<String> handle(
     Exception e) {

   return new ResponseEntity<>(
     e.getMessage(),
     HttpStatus.BAD_REQUEST
   );
 }
}
