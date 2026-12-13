export function countHighPriorityOpenQuestions(clarifications) {
  return clarifications.filter(
    (question) => ['critical', 'high'].includes(question.priority) && question.status === 'pending'
  ).length;
}
