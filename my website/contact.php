<?php
  // Configuration
  $toEmail = 'onlysonuk2@gmail.com'; // Replace with your email address
  $subject = 'Contact Form Submission';

  // Get form data
  $name = $_POST['name'];
  $email = $_POST['email'];
  $message = $_POST['message'];

  // Validate form data
  if (empty($name) || empty($email) || empty($message)) {
    echo 'Please fill in all fields.';
    exit;
  }

  // Send email
  $headers = 'From: ' . $email . "\r\n" .
             'Reply-To: ' . $email . "\r\n" .
             'MIME-Version: 1.0' . "\r\n" .
             'Content-Type: text/html; charset=UTF-8';

  $body = '<p>Name: ' . $name . '</p>' .
           '<p>Email: ' . $email . '</p>' .
           '<p>Message: ' . $message . '</p>';

  if (mail($toEmail, $subject, $body, $headers)) {
    echo 'Message sent successfully!';
  } else {
    echo 'Error sending message. Please try again.';
  }
?>