import React, { useState, ChangeEvent, FormEvent } from 'react';

/**
 * Defines the props for the FeedbackForm component.
 * Although this example doesn't use props, it's good practice
 * to define them for future extensibility (e.g., handling submission).
 */
interface FeedbackFormProps {
  // onSubmitFeedback: (feedback: string) => void;
}

/**
 * A component for users to submit feedback.
 * @param props The props for the component.
 */
const FeedbackForm: React.FC<FeedbackFormProps> = () => {
  // State to hold the user's input for the feedback
  const [feedback, setFeedback] = useState<string>('');
  // State to manage the loading/submission status
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  // State to display a success message
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  /**
   * Handles changes in the textarea element.
   * @param event The change event from the textarea.
   */
  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    // Update the feedback state with the current value of the textarea
    setFeedback(event.target.value);
  };

  /**
   * Handles the form submission event.
   * @param event The form submission event.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    // Prevent the default form submission behavior (page reload)
    event.preventDefault();

    // Basic validation
    if (feedback.trim() === '') {
      alert('Please enter your feedback before submitting.');
      return;
    }

    // Set submitting state to true
    setIsSubmitting(true);
    setIsSubmitted(false); // Reset submitted state

    // --- Replace this with your actual API call or submission logic ---
    console.log('Submitting Feedback:', feedback);

    try {
      // Simulate an API call delay (e.g., 2 seconds)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Assume successful submission
      console.log('Feedback submitted successfully!');
      setIsSubmitted(true); // Show success message
      setFeedback(''); // Clear the textarea after submission
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Failed to submit feedback. Please try again.');
    } finally {
      // Set submitting state back to false
      setIsSubmitting(false);
      
      // Optional: Hide the success message after a delay
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Give Us Feedback! 📝</h2>
      <p style={styles.description}>
        We'd love to hear your thoughts on the expense tracker—what you like, what we can improve, or any bugs you've found.
      </p>

      {isSubmitted && (
        <div style={styles.successMessage}>
          Thank you for your feedback! It helps us a lot.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label htmlFor="feedback-input" style={styles.label}>
            Your Feedback:
          </label>
          <textarea
            id="feedback-input"
            value={feedback}
            onChange={handleInputChange}
            rows={6}
            placeholder="Type your suggestions, comments, or bug reports here..."
            required
            disabled={isSubmitting}
            style={styles.textarea}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || feedback.trim() === ''}
          style={styles.button}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
};

// Simple inline styles for quick setup (you'd typically use CSS modules or a styling library)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '20px',
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  description: {
    marginBottom: '20px',
    color: '#555',
    fontSize: '14px',
  },
  formGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#333',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '16px',
    resize: 'vertical',
    boxSizing: 'border-box', // Ensures padding/border is inside the width
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background-color 0.3s',
  },
  successMessage: {
    padding: '10px',
    marginBottom: '15px',
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '1px solid #c3e6cb',
    borderRadius: '4px',
    textAlign: 'center',
  }
};

export default FeedbackForm;