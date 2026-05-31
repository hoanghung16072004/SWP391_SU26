
-- 1. USERS
--------------------------------------------------------------------------------
CREATE TABLE Users (
    UserId INT IDENTITY(1,1) PRIMARY KEY,
    FullName NVARCHAR(200) NOT NULL,
    Email NVARCHAR(256) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(512) NOT NULL,

    [Role] NVARCHAR(50) NOT NULL,
    AvatarUrl NVARCHAR(512) NULL,

    [Status] NVARCHAR(50) NOT NULL DEFAULT 'Active',

    IsDeleted BIT NOT NULL DEFAULT 0,

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(7) NULL,

    CONSTRAINT CK_Users_Status
    CHECK ([Status] IN ('Active','Inactive','Suspended'))
);

--------------------------------------------------------------------------------
-- 2. TUTOR PROFILES
--------------------------------------------------------------------------------
CREATE TABLE TutorProfiles (
    TutorProfileId INT IDENTITY(1,1) PRIMARY KEY,
    TutorId INT NOT NULL,

    Bio NVARCHAR(MAX) NULL,
    Experience NVARCHAR(500) NULL,

    Subjects NVARCHAR(500) NULL,

    PricePerHour DECIMAL(18,2) NULL,

    VerificationStatus NVARCHAR(50) NOT NULL DEFAULT 'Pending',

    TeachingMethod NVARCHAR(100) NULL,
    Location NVARCHAR(200) NULL,

    RatingAverage DECIMAL(3,2) NULL DEFAULT 0,
    RatingCount INT NOT NULL DEFAULT 0,

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(7) NULL,

    CONSTRAINT FK_TutorProfiles_Users
        FOREIGN KEY (TutorId) REFERENCES Users(UserId) ON DELETE CASCADE,

    CONSTRAINT CK_TutorProfiles_Price CHECK (PricePerHour >= 0),
    CONSTRAINT CK_TutorProfiles_Rating CHECK (RatingAverage BETWEEN 0 AND 5),

    CONSTRAINT CK_TutorProfiles_Verification
        CHECK (VerificationStatus IN ('Pending','Verified','Rejected'))
);

--------------------------------------------------------------------------------
-- 3. COURSES
--------------------------------------------------------------------------------
CREATE TABLE Courses (
    CourseId INT IDENTITY(1,1) PRIMARY KEY,
    TutorId INT NOT NULL,

    Title NVARCHAR(250) NOT NULL,
    Description NVARCHAR(MAX) NULL,
    Price DECIMAL(18,2) NOT NULL,

    [Status] NVARCHAR(50) NOT NULL DEFAULT 'Published',

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(7) NULL,

    CONSTRAINT FK_Courses_Users
        FOREIGN KEY (TutorId) REFERENCES Users(UserId) ON DELETE CASCADE,

    CONSTRAINT CK_Courses_Price CHECK (Price >= 0),

    CONSTRAINT CK_Courses_Status
        CHECK ([Status] IN ('Published','Draft','Archived'))
);

--------------------------------------------------------------------------------
-- 4. JOB POSTS
--------------------------------------------------------------------------------
CREATE TABLE JobPosts (
    JobPostId INT IDENTITY(1,1) PRIMARY KEY,
    StudentId INT NOT NULL,

    SubjectCode NVARCHAR(100) NULL,
    GradeLevel NVARCHAR(100) NULL,
    LearningMethod NVARCHAR(100) NULL,
    Location NVARCHAR(200) NULL,

    [Status] NVARCHAR(50) NOT NULL DEFAULT 'Pending',

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(7) NULL,

    CONSTRAINT FK_JobPosts_Users
        FOREIGN KEY (StudentId) REFERENCES Users(UserId),

    CONSTRAINT CK_JobPosts_Status
        CHECK ([Status] IN ('Pending','Approved','Rejected','Closed'))
);

--------------------------------------------------------------------------------
-- 5. TUTOR JOB POSTS
--------------------------------------------------------------------------------
CREATE TABLE TutorJobPosts (
    TutorJobPostId INT IDENTITY(1,1) PRIMARY KEY,
    TutorId INT NOT NULL,

    Subject NVARCHAR(200) NOT NULL,
    TuitionFee DECIMAL(18,2) NOT NULL,

    [Status] NVARCHAR(50) NOT NULL DEFAULT 'Published',

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(7) NULL,

    CONSTRAINT FK_TutorJobPosts_Users
        FOREIGN KEY (TutorId) REFERENCES Users(UserId) ON DELETE CASCADE,

    CONSTRAINT CK_TutorJobPosts_Fee CHECK (TuitionFee >= 0),

    CONSTRAINT CK_TutorJobPosts_Status
        CHECK ([Status] IN ('Published','Draft','Archived'))
);

--------------------------------------------------------------------------------
-- 6. OTP
--------------------------------------------------------------------------------
CREATE TABLE OTPVerifications (
    VerificationId INT IDENTITY(1,1) PRIMARY KEY,
    UserId INT NOT NULL,

    Code NVARCHAR(20) NOT NULL,
    Purpose NVARCHAR(50) NOT NULL,

    IsUsed BIT NOT NULL DEFAULT 0,
    ExpiresAt DATETIME2(7) NOT NULL,

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_OTP_Users
        FOREIGN KEY (UserId) REFERENCES Users(UserId) ON DELETE CASCADE,

    CONSTRAINT CK_OTP_Purpose
        CHECK (Purpose IN ('Registration','PasswordReset'))
);

--------------------------------------------------------------------------------
-- 7. BOOKINGS
--------------------------------------------------------------------------------
CREATE TABLE Bookings (
    BookingId INT IDENTITY(1,1) PRIMARY KEY,

    StudentId INT NOT NULL,
    TutorId INT NOT NULL,
    CourseId INT NULL,

    ScheduleStart DATETIME2(7) NOT NULL,
    ScheduleEnd DATETIME2(7) NOT NULL,

    [Status] NVARCHAR(50) NOT NULL DEFAULT 'Pending',

    RequestedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),
    UpdatedAt DATETIME2(7) NULL,

    Notes NVARCHAR(MAX) NULL,

    CONSTRAINT FK_Bookings_Student FOREIGN KEY (StudentId) REFERENCES Users(UserId),
    CONSTRAINT FK_Bookings_Tutor FOREIGN KEY (TutorId) REFERENCES Users(UserId),
    CONSTRAINT FK_Bookings_Course FOREIGN KEY (CourseId) REFERENCES Courses(CourseId) ON DELETE SET NULL,

    CONSTRAINT CK_Bookings_Time CHECK (ScheduleStart < ScheduleEnd),

    CONSTRAINT CK_Bookings_Status
        CHECK ([Status] IN ('Pending','Accepted','Rejected','Completed','Cancelled'))
);

--------------------------------------------------------------------------------
-- 8. PAYMENTS
--------------------------------------------------------------------------------
CREATE TABLE Payments (
    PaymentId INT IDENTITY(1,1) PRIMARY KEY,

    BookingId INT NOT NULL,
    StudentId INT NOT NULL,

    Amount DECIMAL(18,2) NOT NULL,

    PaymentMethod NVARCHAR(50) NOT NULL DEFAULT 'VNPay',

    TransactionId NVARCHAR(100) NOT NULL UNIQUE,

    [Status] NVARCHAR(50) NOT NULL DEFAULT 'Pending',

    PaymentDate DATETIME2(7) NULL,
    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_Payments_Booking FOREIGN KEY (BookingId) REFERENCES Bookings(BookingId) ON DELETE CASCADE,
    CONSTRAINT FK_Payments_User FOREIGN KEY (StudentId) REFERENCES Users(UserId),

    CONSTRAINT CK_Payments_Amount CHECK (Amount >= 0),

    CONSTRAINT CK_Payments_Status
        CHECK ([Status] IN ('Pending','Success','Failed'))
);

--------------------------------------------------------------------------------
-- 9. REVIEWS
--------------------------------------------------------------------------------
CREATE TABLE Reviews (
    ReviewId INT IDENTITY(1,1) PRIMARY KEY,

    StudentId INT NOT NULL,
    TutorId INT NOT NULL,
    BookingId INT NOT NULL UNIQUE,

    Rating INT NOT NULL,
    Comment NVARCHAR(MAX) NULL,

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_Reviews_Student FOREIGN KEY (StudentId) REFERENCES Users(UserId),
    CONSTRAINT FK_Reviews_Tutor FOREIGN KEY (TutorId) REFERENCES Users(UserId),
    CONSTRAINT FK_Reviews_Booking FOREIGN KEY (BookingId) REFERENCES Bookings(BookingId) ON DELETE CASCADE,

    CONSTRAINT CK_Reviews_Rating CHECK (Rating BETWEEN 1 AND 5)
);

--------------------------------------------------------------------------------
-- 10. MATERIALS
--------------------------------------------------------------------------------
CREATE TABLE Materials (
    MaterialId INT IDENTITY(1,1) PRIMARY KEY,

    CourseId INT NOT NULL,
    UploadedBy INT NOT NULL,

    FileName NVARCHAR(255) NOT NULL,
    FileUrl NVARCHAR(512) NOT NULL,
    FileSizeBytes BIGINT NOT NULL,
    ContentType NVARCHAR(100) NOT NULL,

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_Materials_Course FOREIGN KEY (CourseId) REFERENCES Courses(CourseId) ON DELETE CASCADE,
    CONSTRAINT FK_Materials_User FOREIGN KEY (UploadedBy) REFERENCES Users(UserId),

    CONSTRAINT CK_Materials_Size CHECK (FileSizeBytes <= 20971520)
);

--------------------------------------------------------------------------------
-- 11. NOTIFICATIONS
--------------------------------------------------------------------------------
CREATE TABLE Notifications (
    NotificationId INT IDENTITY(1,1) PRIMARY KEY,

    UserId INT NOT NULL,
    Content NVARCHAR(MAX) NOT NULL,

    IsRead BIT NOT NULL DEFAULT 0,

    RelatedBookingId INT NULL,
    RelatedPaymentId INT NULL,

    CreatedAt DATETIME2(7) NOT NULL DEFAULT SYSUTCDATETIME(),

    CONSTRAINT FK_Notifications_User FOREIGN KEY (UserId) REFERENCES Users(UserId) ON DELETE CASCADE,
    CONSTRAINT FK_Notifications_Booking FOREIGN KEY (RelatedBookingId) REFERENCES Bookings(BookingId) ON DELETE SET NULL,
    CONSTRAINT FK_Notifications_Payment FOREIGN KEY (RelatedPaymentId) REFERENCES Payments(PaymentId)
);

--------------------------------------------------------------------------------
-- INDEXES
--------------------------------------------------------------------------------
CREATE INDEX IX_Users_Email ON Users(Email);
CREATE INDEX IX_Users_Role_Status ON Users([Role],[Status]);

CREATE INDEX IX_Bookings_Student ON Bookings(StudentId);
CREATE INDEX IX_Bookings_Tutor ON Bookings(TutorId);

CREATE INDEX IX_Payments_Booking ON Payments(BookingId);

CREATE INDEX IX_Reviews_Tutor ON Reviews(TutorId);

CREATE INDEX IX_Courses_Tutor ON Courses(TutorId);

CREATE INDEX IX_Materials_Course ON Materials(CourseId);

CREATE INDEX IX_Notifications_User ON Notifications(UserId);