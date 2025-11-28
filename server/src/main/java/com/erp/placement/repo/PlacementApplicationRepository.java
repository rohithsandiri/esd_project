package com.erp.placement.repo;

import com.erp.placement.domain.PlacementApplication;
import com.erp.placement.domain.PlacementOffer;
import com.erp.placement.domain.Student;
import com.erp.placement.domain.PlacementApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PlacementApplicationRepository extends JpaRepository<PlacementApplication, Long> {
    List<PlacementApplication> findByOffer(PlacementOffer offer);
    List<PlacementApplication> findByOfferAndStatus(PlacementOffer offer, PlacementApplicationStatus status);
    Optional<PlacementApplication> findByOfferAndStudent(PlacementOffer offer, Student student);
}
