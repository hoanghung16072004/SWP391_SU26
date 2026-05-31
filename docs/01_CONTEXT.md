# TutorFinder System Context Document

## Project Introduction

TutorFinder is an online tutoring marketplace and learning management platform designed to connect Students, Parents, Tutors, and Admins. The platform enables learners to discover qualified tutors, book lessons, make secure payments through VNPay, communicate in real time, manage course content, and track learning progress.

## Business Objectives

* Enable Students and Parents to efficiently search for and engage qualified tutors.
* Provide Tutors with tools to manage profiles, courses, schedules, verification, and student interactions.
* Deliver a secure online payment experience using VNPay integrated with booking lifecycle control.
* Support administrative oversight through verification, approval, and content moderation workflows.
* Improve learning outcomes with structured course materials, progress tracking, and review mechanisms.

## Problem Statement

Many learners face difficulty finding verified and reliable tutors, managing scheduling conflicts, and handling payments across disparate systems. Tutors struggle to attract students, manage bookings, and demonstrate credibility. Current manual or fragmented tutoring workflows lead to low transparency, inefficient communication, and weak accountability.

TutorFinder solves these issues by centralizing tutor discovery, scheduling, payment, verification, course delivery, and real-time communication in a single platform.

## Target Users

* **Guests:** Visitors who browse tutor profiles, courses, and general information without logging in.
* **Students:** Learners or parents who search for tutors, request bookings, pay for lessons, access materials, and review tutors.
* **Parents:** Guardians who manage learning arrangements on behalf of a Student.
* **Tutors:** Educators who publish profiles, manage schedules, upload learning materials, receive bookings, and apply to jobs.
* **Admins:** Platform operators responsible for user management, verification approvals, job moderation, and system oversight.

## System Scope

### Included

* Tutor search, discovery, and profile display.
* Account registration, authentication, and profile management.
* Tutor booking and schedule management.
* VNPay payment processing and transaction verification.
* Real-time chat between Students and Tutors.
* Course and material management, including upload and secure download.
* Tutor verification and administrative approval workflows.
* Job posting and tutor recruitment functionality.
* Notification system for booking status, updates, and messages.
* Google Calendar synchronization for confirmed Tutor sessions.

### Excluded

* In-person venue booking and logistics coordination.
* Full learning management system features such as quizzes, grading engines, or certifications.
* Multi-currency payment support beyond VNPay.
* Automated tutor performance analytics beyond basic progress tracking.

## Stakeholders

* **Students and Parents:** Primary consumers of tutor services and learning materials.
* **Tutors:** Service providers who need efficient management tools and verified profiles.
* **Admins:** Supervisors responsible for platform trust, quality, and compliance.
* **Business Owners:** Decision-makers who require a scalable tutoring marketplace.
* **Technical Team:** Developers and operators responsible for delivering and maintaining the platform.

## High Level System Workflow

1. **User Registration:** Guest creates an account, verifies email via OTP, and logs in.
2. **Tutor Search:** Student browses tutors, reviews profiles, and applies search filters.
3. **Booking Request:** Student selects a time slot, submits a booking request, and selects a payment option.
4. **Payment Processing:** System initiates VNPay transaction, verifies callback checksum, and confirms payment.
5. **Booking Confirmation:** Tutor receives booking notification, then accepts, rejects, or reschedules the request.
6. **Session Management:** Confirmed lessons are shown in calendars, optionally synced to Google Calendar.
7. **Learning Delivery:** Tutor uploads materials, Students access materials, and chat is used for communication.
8. **Review and History:** After completion, Students submit reviews and the system records learning history.
9. **Administration:** Admin reviews tutor verification, approves job posts, and manages user and booking exceptions.

## External Systems

* **VNPay:** Payment gateway for processing online bookings and verifying transactions.
* **Google Calendar API:** Optional integration to synchronize Tutor schedules and confirmed sessions.
* **Email/SMS Provider:** Service for delivering OTP codes, notifications, and account alerts.
* **Cloud Storage:** External object storage for secure tutor documents, course materials, and uploaded media.

## Benefits of the System

* **Improved Access:** Students can quickly find and compare qualified tutors.
* **Stronger Trust:** Tutor verification and review systems increase confidence.
* **Reduced Friction:** Integrated booking, payment, and schedule management streamline the tutor engagement process.
* **Better Communication:** Real-time chat and notification capabilities enable timely coordination.
* **Administrative Control:** Admins can enforce platform policies, approve content, and manage disputes.
* **Scalable Operation:** Cloud-based services and modular features support future expansion.
