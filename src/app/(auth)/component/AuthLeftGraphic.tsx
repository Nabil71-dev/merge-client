import MergeIcon from "@/icons/merge.icon";

export default function AuthGraphic() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center max-w-sm">
        <div className="mx-auto mb-6 w-40 h-40 flex items-center justify-center">
          <MergeIcon height="180px" weight="180px" />
        </div>

        <h2 className="text-3xl font-semibold">Merge</h2>
        <p className="mt-3 text-sm text-slate-600">
          Connet with genius people around the world using Merge.
        </p>
      </div>
    </div>
  );
}
