import { ISubmissionRepository } from '../../../infrastructure/fileSystem/fileRepository';

export class DeleteSubmissionUseCase {
  constructor(private repository: ISubmissionRepository) {}

  async execute(id: string): Promise<void> {

    // Get all submissions
    const submissions = await this.repository.findAll();
    const index = submissions.findIndex(s => s.id === id);

    if (index === -1) {
      throw new Error('Submission not found');
    }

    const existingSubmission = submissions[index];

    // Prevent deleting twice
    if (existingSubmission.deletedAt) {
      throw new Error('Submission already deleted');
    }

    // Soft delete
    existingSubmission.deletedAt = new Date().toISOString();

    submissions[index] = existingSubmission;

    await this.repository.saveAll(submissions);

  }
}