export default function CommentList({ comments }) {
  if (!comments.length)
    return <p className="text-gray-500 mt-4">No comments yet.</p>;

  return (
    <div className="mt-5 space-y-4">
      {comments.map((c) => (
        <div key={c.id} className="bg-gray-100 p-3 rounded-lg shadow">
          <p className="text-sm text-gray-800">{c.text}</p>
          <p className="text-xs text-gray-500 mt-1">By {c.author}</p>
        </div>
      ))}
    </div>
  );
}