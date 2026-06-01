import { TrashIcon } from "lucide-react";

function AuthorCard({ author, onChange, onDelete }) {
  return (
    <div className="flex gap-2 items-center bg-base-300 p-2 rounded w-fit">
      <div>
        <input
          type="text"
          placeholder="Author Name"
          className="input input-sm"
          value={author.name}
          onChange={(e) => onChange("name", e.target.value, author.id)}
          required={true}
        />
      </div>
      <div>
        <select
          name="role"
          id="role"
          className="select select-sm mt-1"
          onChange={(e) => onChange("role", e.target.value, author.id)}
          value={author.role}
        >
          <option value="Individual">Individual</option>
          <option value="Company">Company</option>
        </select>
      </div>
      <TrashIcon
        className="transition cursor-pointer hover:stroke-red-500"
        onClick={() => onDelete(author.id)}
      />
    </div>
  );
}

export default AuthorCard;
