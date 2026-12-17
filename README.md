# Exam Preparation Planner

A simple and interactive web application designed to help students organize their subjects, schedule exams, manage daily study tasks, and monitor their overall preparation progress.

## About the Project

The **Exam Preparation Planner** is a student productivity web application developed to make exam preparation more organized and manageable. Instead of maintaining separate lists for subjects, examination dates, and study activities, students can manage everything through a single dashboard.

The application provides a user-based login and registration system, subject management, exam scheduling, study task tracking, and automatic progress calculations. It also includes real-time countdown timers that help students stay aware of approaching examinations.

The main objective of this project is to provide students with a simple and centralized platform to plan their preparation, track completed tasks, and maintain a clear overview of their academic goals.

## Features

### 1. User Login and Registration
- Allows new users to create an account with a username and password.
- Validates username and password requirements.
- Prevents duplicate usernames.

### 2. Subject Management
- Prevent duplicate subject entries.
- Delete subjects when they are no longer required.
- Automatically removes the associated exams and tasks when a subject is deleted.

### 3. Exam Scheduling
- Add an exam title and date with a specific time.
- Prevents scheduling examinations for past dates.
- Delete scheduled examinations whenever required.

### 4. Real-Time Exam Countdown
- Displays a live countdown for every scheduled examination.
- Shows the remaining days, hours, minutes, and seconds.
- Displays a message when the examination time has passed.

### 5. Study Task Management
- Create study tasks under specific subjects.
- Mark tasks as completed using checkboxes.
- Delete tasks whenever required.
- Track completed and pending tasks.

### 6. Progress Tracking Dashboard
- Tracks completed tasks against total tasks.
- Automatically calculates the overall preparation percentage.
- Provides visual progress bars for individual subjects and overall preparation.

## Technologies Used

- **HTML5:** Used to structure the website and create forms, sections, dashboard elements, and input fields.
- **CSS3:** Used for styling, layouts, responsive design, cards, buttons, and progress indicators.
- **JavaScript:** Used to implement login and registration, subject management, exam scheduling, task operations, countdown timers, and dynamic progress calculations.
- **DOM Manipulation:** Used to dynamically update dashboard content based on user interactions.

## How It Works

1. Users can register with a username and password or log in using an existing account.
2. After logging in, they can add the subjects they want to prepare for.
3. Examinations can be scheduled by selecting a subject, entering an exam title, and choosing a future date and time.
4. Students can create study tasks for each subject and mark them as completed after finishing them.
5. The dashboard automatically updates the countdown timers, task statistics, and preparation progress.
6. Users can delete subjects, examinations, and tasks whenever necessary.


## Current Limitations

- User accounts and application data are stored in JavaScript variables.
- Data is not permanently saved and will be cleared when the page is refreshed.
- The application currently does not use a backend or database.
- Authentication is implemented on the client side and is intended for demonstration purposes.

## Future Enhancements

- Integrate a backend and database for permanent data storage.
- Implement secure user authentication.
- Add browser-based notifications and exam reminders.
- Introduce weekly and monthly study schedules.
- Add subject-wise performance analytics.
- Include study session timers and daily study goals.
- Provide options to edit existing subjects, examinations, and tasks.
