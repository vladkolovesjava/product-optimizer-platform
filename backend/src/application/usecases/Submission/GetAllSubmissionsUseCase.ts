import { GetSubmissionsResponse } from '../../../presentation/responses/Submission/GetSubmissionsResponse';
import { ISubmissionRepository } from '../../../infrastructure/fileSystem/fileRepository';

export class GetAllSubmissionsUseCase {
  constructor(private repository: ISubmissionRepository) {}

  async execute(): Promise<GetSubmissionsResponse> {
    const submissions = await this.repository.findAll();

    // Filter out soft-deleted submissions
  const activeSubmissions = submissions.filter((s) => !s.deletedAt);

    // Sort by creation date (newest first)
    const sortedSubmissions = activeSubmissions.sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return new GetSubmissionsResponse(sortedSubmissions);
  }
}
