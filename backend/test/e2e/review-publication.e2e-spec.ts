import { PublicationService } from "../../src/modules/documents/publication.service";

describe("review publication e2e", () => {
  it("returns a published status for an approved version handoff", () => {
    const publicationService = new PublicationService();

    expect(publicationService.publishApprovedVersion()).toEqual({ status: "published" });
  });
});
