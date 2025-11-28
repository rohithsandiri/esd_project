package com.erp.placement;

import com.erp.placement.domain.*;
import com.erp.placement.dto.OfferDto;
import com.erp.placement.dto.StudentDto;
import com.erp.placement.repo.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class PlacementService {

    private static final Logger log = LoggerFactory.getLogger(PlacementService.class);

    private final PlacementOfferRepository offerRepo;
    private final OrganisationRepository orgRepo;
    private final StudentRepository studentRepo;
    private final PlacementApplicationRepository appRepo;

    public PlacementService(PlacementOfferRepository offerRepo,
                            OrganisationRepository orgRepo,
                            StudentRepository studentRepo,
                            PlacementApplicationRepository appRepo) {
        this.offerRepo = offerRepo;
        this.orgRepo = orgRepo;
        this.studentRepo = studentRepo;
        this.appRepo = appRepo;
    }

    

    public List<OfferDto> listOffers() {
        var offers = offerRepo.findAll();
        log.debug("listOffers -> count={}", offers.size());
        return offers.stream()
                .map(o -> new OfferDto(
                        o.getId(),
                        o.getOrganisation().getName(),
                        o.getTitle(),
                        o.getMinGrade(),
                        o.getDomain(),
                        o.getSpecialisation()
                ))
                .toList();
    }

    public List<StudentDto> studentsForOffer(long offerId, String grade, String specialisation, String domain, Boolean applied) {
        log.debug("Returning all students for offer {}", offerId);
        
        // Verify offer exists
        PlacementOffer offer = offerRepo.findById(offerId)
            .orElseThrow(() -> new IllegalArgumentException("Offer not found: " + offerId));
        
        // Get all students
        List<Student> allStudents = studentRepo.findAll();
        log.debug("Total students in system: {}", allStudents.size());
        
        // Get all applications for this offer
        List<PlacementApplication> applications = appRepo.findByOffer(offer);
        log.debug("Found {} applications for offer {}", applications.size(), offerId);
        
        // Create a map of studentId to their application status for quick lookup
        Map<Long, PlacementApplicationStatus> studentStatusMap = applications.stream()
            .collect(Collectors.toMap(
                app -> app.getStudent().getId(),
                PlacementApplication::getStatus
            ));

        return allStudents.stream()
            .map(student -> {
                boolean hasApplication = studentStatusMap.containsKey(student.getId());
                PlacementApplicationStatus status = hasApplication ? 
                    studentStatusMap.get(student.getId()) : 
                    PlacementApplicationStatus.NOT_APPLIED;
                
                // A student is considered to have applied only if they have an application 
                // AND their status is not NOT_APPLIED
                boolean hasApplied = hasApplication && 
                    status != PlacementApplicationStatus.NOT_APPLIED;
                
                // Ensure status is NOT_APPLIED if the student hasn't applied
                if (!hasApplied) {
                    status = PlacementApplicationStatus.NOT_APPLIED;
                }
                
                return new StudentDto(
                    student.getId(), 
                    student.getName(), 
                    student.getGrade(), 
                    student.getCgpa(),
                    student.getDomain(),
                    student.getSpecialisation(),
                    hasApplied,
                    status.name()
                );
            })
            .collect(Collectors.toList());
    }

    private boolean meetsGrade(String studentGrade, String minGrade) {
        if (studentGrade == null) return false;
        // Simple mapping: A > B > C > D > E > F
        String order = "ABCDEF";
        int s = order.indexOf(studentGrade.toUpperCase());
        int m = order.indexOf(minGrade.toUpperCase());
        if (s == -1 || m == -1) return false;
        return s <= m; // 'A' index 0 is best
    }

    @Transactional
    public void updateStudentStatus(long offerId, long studentId, String status) {
        try {
            log.info("Updating status for student {} to {} for offer {}", studentId, status, offerId);
            
            PlacementOffer offer = offerRepo.findById(offerId)
                .orElseThrow(() -> new IllegalArgumentException("Offer not found: " + offerId));
                
            Student student = studentRepo.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found: " + studentId));
            
            log.debug("Found offer: {} and student: {}", offer.getId(), student.getId());
            
            // Find the existing application
            PlacementApplication app = appRepo.findByOfferAndStudent(offer, student)
                .orElseThrow(() -> {
                    log.warn("Cannot update status: Student {} has not applied for offer {}", studentId, offerId);
                    return new IllegalStateException("Student has not applied for this offer");
                });
            
            log.debug("Current application status: {}", app.getStatus());
            
            // Additional check to ensure the student has actually applied
            if (app.getStatus() == PlacementApplicationStatus.NOT_APPLIED) {
                log.warn("Cannot update status: Student {} has status NOT_APPLIED for offer {}", studentId, offerId);
                throw new IllegalStateException("Cannot update status for a student who has not applied");
            }
            
            // Update the status
            PlacementApplicationStatus newStatus;
            try {
                newStatus = PlacementApplicationStatus.valueOf(status);
                
                // Prevent changing to NOT_APPLIED status through this endpoint
                if (newStatus == PlacementApplicationStatus.NOT_APPLIED) {
                    throw new IllegalArgumentException("Cannot set status to NOT_APPLIED through this endpoint");
                }
            } catch (IllegalArgumentException e) {
                log.error("Invalid status value: " + status, e);
                throw new IllegalArgumentException("Invalid status: " + status);
            }
            
            app.setStatus(newStatus);
            PlacementApplication saved = appRepo.save(app);
            
            log.info("Successfully updated status for student {} to {} for offer {}", 
                   studentId, saved.getStatus(), offerId);
            
        } catch (Exception e) {
            log.error("Error updating student status", e);
            throw e; // Re-throw to be handled by the controller
        }
    }
    
    // Kept for backward compatibility
    @Deprecated
    public void selectStudent(long offerId, long studentId) {
        updateStudentStatus(offerId, studentId, "SELECTED");
    }
}
