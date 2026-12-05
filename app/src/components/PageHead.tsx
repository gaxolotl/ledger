import { SECTION_COUNT } from "../lib/site";
import { Badge, Button } from "./ui";

export default function PageHead() {
  return (
    <div className="page-head">
      <div className="page-head-row">
        <div>
          <h1>Components</h1>
        </div>
        <div className="page-actions">
          <Button variant="outline" icon="command" data-command-open>
            Command
          </Button>
          <Button variant="primary" icon="user-plus" data-toast="invite">
            Invite
          </Button>
        </div>
      </div>
    </div>
  );
}
