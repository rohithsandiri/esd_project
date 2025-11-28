package com.erp.placement;

import com.erp.placement.dto.OfferDto;
import com.erp.placement.dto.SelectStudentRequest;
import com.erp.placement.dto.StudentDto;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@CrossOrigin(origins = "http://localhost:5173") // Match your frontend URL
@RequestMapping("/api")
public class PlacementController {

    private final PlacementService service;

    public PlacementController(PlacementService service) {
        this.service = service;
    }

    @GetMapping("/offers")
    public List<OfferDto> listOffers() {
        return service.listOffers();
    }

    @GetMapping("/offers/{offerId}/students")
    public List<StudentDto> studentsForOffer(@PathVariable("offerId") long offerId,
                                             @RequestParam(value = "grade", required = false) String grade,
                                             @RequestParam(value = "specialisation", required = false) String specialisation,
                                             @RequestParam(value = "domain", required = false) String domain,
                                             @RequestParam(value = "applied", required = false) Boolean applied) {
        return service.studentsForOffer(offerId, grade, specialisation, domain, applied);
    }

    @PostMapping(value = "/offers/{offerId}/select", produces = "application/json")
    @ResponseBody
    public ResponseEntity<Map<String, Object>> selectStudent(
            @PathVariable("offerId") long offerId, 
            @RequestBody SelectStudentRequest req) {
        
        log.info("Received select request for offerId: {}, studentId: {}", offerId, req.getStudentId());
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (req.getStudentId() == null) {
                log.error("Student ID is null in select request");
                response.put("success", false);
                response.put("message", "Student ID is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            service.updateStudentStatus(offerId, req.getStudentId(), "SELECTED");
            log.info("Successfully selected student {} for offer {}", req.getStudentId(), offerId);
            
            response.put("success", true);
            response.put("message", "Student selected successfully");
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            log.error("Error selecting student " + req.getStudentId() + " for offer " + offerId, e);
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @PostMapping(value = "/offers/{offerId}/reject", produces = "application/json")
    @ResponseBody
    public ResponseEntity<Map<String, Object>> rejectStudent(
            @PathVariable("offerId") long offerId, 
            @RequestBody SelectStudentRequest req) {
        
        log.info("Received reject request for offerId: {}, studentId: {}", offerId, req.getStudentId());
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (req.getStudentId() == null) {
                log.error("Student ID is null in reject request");
                response.put("success", false);
                response.put("message", "Student ID is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            service.updateStudentStatus(offerId, req.getStudentId(), "REJECTED");
            log.info("Successfully rejected student {} for offer {}", req.getStudentId(), offerId);
            
            response.put("success", true);
            response.put("message", "Student rejected successfully");
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            log.error("Error rejecting student " + req.getStudentId() + " for offer " + offerId, e);
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
}
