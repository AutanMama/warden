import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Lock, X } from "lucide-react";
import Seal from "../components/brand/Seal";
import Stamp from "../components/brand/Stamp";
import Button from "../components/ui/Button";
import Notice from "../components/ui/Notice";
import { DocumentSkeleton } from "../components/ui/Skeleton";
import { useAuth } from "../context/useAuth";
import { can } from "../lib/permissions";
import {
  apiMessage,
  formatDateTime,
  formatDay,
  refNo,
  ROLE_LABEL,
} from "../lib/format";
import {
  approveRequest,
  getRequest,
  getRequestHistory,
  rejectRequest,
} from "../api/requests";

function Particular({ n, label, children }) {
  return (
    <div className="grid grid-cols-[28px_120px_1fr] items-baseline gap-2 border-b border-dashed border-line py-3 sm:grid-cols-[32px_160px_1fr]">
      <span className="font-mono text-sm text-brass">{n}.</span>
      <span className="label text-muted">{label}</span>
      <span className="text-[15px] break-words">{children}</span>
    </div>
  );
}

function SignatureLine({ heading, person, date, pendingText }) {
  return (
    <div>
      <p className="label text-muted">{heading}</p>
      <div className="mt-3 flex h-12 items-end border-b-2 border-ink/70 pb-1">
        {person ? (
          <span className="font-serif text-2xl text-green italic">
            {person.name}
          </span>
        ) : (
          <span className="font-serif text-muted italic">{pendingText}</span>
        )}
      </div>
      <p className="mt-1.5 text-xs text-muted">
        {person
          ? `${ROLE_LABEL[person.role] || person.role} · ${formatDateTime(date)}`
          : "Not yet signed"}
      </p>
    </div>
  );
}

export default function RequestDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [request, setRequest] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [deciding, setDeciding] = useState(null);
  const [justDecided, setJustDecided] = useState(false);

  useEffect(() => {
    Promise.all([getRequest(id), getRequestHistory(id)])
      .then(([req, hist]) => {
        setRequest(req);
        setHistory(hist);
      })
      .catch((err) => setError(apiMessage(err, "Couldn’t load this request.")))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <DocumentSkeleton />;

  if (error || !request) {
    return (
      <div className="mx-auto max-w-3xl py-16 text-center">
        <Stamp status="missing" />
        <p className="mt-6 text-muted">{error || "Request not found."}</p>
        <Link
          to="/requests"
          className="mt-4 inline-block font-semibold text-green hover:underline"
        >
          Back to the register
        </Link>
      </div>
    );
  }

  const isMaker = user?.email === request.maker.email;
  const blockedReason = isMaker
    ? "You filed this request, so you can’t be its checker. Another officer must decide it."
    : !can(user?.role, "approve_request")
      ? "Your role can file requests but not decide them."
      : null;

  async function decide(action) {
    setDeciding(action);
    setActionError("");
    try {
      const updated =
        action === "approve"
          ? await approveRequest(id)
          : await rejectRequest(id);
      setRequest(updated);
      setHistory(await getRequestHistory(id));
      setJustDecided(true);
    } catch (err) {
      setActionError(apiMessage(err, "That action failed."));
    } finally {
      setDeciding(null);
    }
  }

  const decided = request.status !== "pending";

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/requests"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to the register
      </Link>

      <article className="relative overflow-hidden rounded-md border border-line bg-bond shadow-sheet">
        <header className="flex items-start justify-between gap-4 border-b-2 border-ink px-6 pt-6 pb-5 sm:px-10 sm:pt-8">
          <div className="flex items-center gap-4">
            <Seal className="size-14 shrink-0 sm:size-16" />
            <div>
              <p className="label text-brass">
                Warden registry · Request for approval
              </p>
              <p className="mt-1 font-mono text-lg">{refNo(request)}</p>
            </div>
          </div>
          <p className="hidden text-right text-xs text-muted sm:block">
            Filed
            <br />
            <span className="font-mono text-sm text-ink">
              {formatDay(request.submittedAt)}
            </span>
          </p>
        </header>

        <div className="relative px-6 py-8 sm:px-10">
          <div className="mb-5 sm:absolute sm:top-8 sm:right-10 sm:mb-0">
            <Stamp
              status={request.status}
              sub={
                decided && request.decidedAt
                  ? formatDay(request.decidedAt)
                  : undefined
              }
              animate={justDecided}
              tilt={-9}
            />
          </div>

          <p className="label text-muted">Subject</p>
          <h1 className="mt-1 font-serif sm:max-w-[60%] text-3xl leading-tight font-semibold sm:text-4xl">
            {request.title}
          </h1>

          <div className="mt-8 border-t border-dashed border-line">
            <Particular n="1" label="Item">
              {request.item}
            </Particular>
            <Particular n="2" label="Amount">
              <span className="font-mono text-base">{request.amount}</span>
            </Particular>
            <Particular n="3" label="Department">
              {request.department}
            </Particular>
            <Particular n="4" label="Reason">
              {request.reason}
            </Particular>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <SignatureLine
              heading="Maker"
              person={request.maker}
              date={request.submittedAt}
            />
            <SignatureLine
              heading="Checker"
              person={decided ? request.decidedBy : null}
              date={request.decidedAt}
              pendingText="Awaiting a checker"
            />
          </div>
        </div>

        {!decided && (
          <section
            className="border-t-2 border-ink bg-board/60 px-6 py-6 sm:px-10"
            aria-label="Checker’s decision"
          >
            <p className="label text-ink">For the checker</p>
            {actionError && <Notice className="mt-3">{actionError}</Notice>}
            {blockedReason ? (
              <Notice tone="info" icon={Lock} className="mt-3">
                {blockedReason}
              </Notice>
            ) : (
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">
                  Your decision is final and goes into the ledger with your
                  name.
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="reject"
                    onClick={() => decide("reject")}
                    loading={deciding === "reject"}
                    disabled={Boolean(deciding)}
                  >
                    <X className="size-4" aria-hidden /> Reject
                  </Button>
                  <Button
                    variant="approve"
                    onClick={() => decide("approve")}
                    loading={deciding === "approve"}
                    disabled={Boolean(deciding)}
                  >
                    <Check className="size-4" aria-hidden /> Approve
                  </Button>
                </div>
              </div>
            )}
          </section>
        )}
      </article>

      <section className="mt-8" aria-labelledby="minutes">
        <h2 id="minutes" className="label mb-3 text-ink">
          Minutes on this file
        </h2>
        <ol className="rounded-md border border-line bg-bond">
          {history.map((h, i) => (
            <li
              key={i}
              className="grid grid-cols-[36px_1fr] gap-3 border-b border-line px-5 py-3 last:border-0 sm:grid-cols-[36px_170px_1fr]"
            >
              <span className="font-mono text-xs text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs text-muted sm:text-sm">
                {formatDateTime(h.time)}
              </span>
              <span className="col-start-2 text-sm sm:col-start-auto">
                <span className="font-semibold">{h.actor}</span>{" "}
                {h.label.toLowerCase()}.
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
