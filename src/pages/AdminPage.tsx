import React, { useCallback, useEffect, useState } from 'react';
import { Award, Building2, Check, Compass, ShieldCheck, Swords, X } from 'lucide-react';
import { supabase } from '../services/supabaseClient';
import { useAuth } from '../services/authContext';
import { useSound } from '../services/soundStore';

interface PendingOrg {
  id: string;
  name: string;
  org_type: string;
  verification_status: string;
}

interface PendingOpp {
  id: string;
  title: string;
  category: string;
  approval_status: string;
}

interface PendingProject {
  id: string;
  title: string;
  user_id: string;
  verification_status: string;
}

interface PendingSubmission {
  id: string;
  challenge_slug: string;
  project_title: string;
  review_status: string;
}

export const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const { playCue } = useSound();

  const [orgs, setOrgs] = useState<PendingOrg[]>([]);
  const [opps, setOpps] = useState<PendingOpp[]>([]);
  const [projects, setProjects] = useState<PendingProject[]>([]);
  const [submissions, setSubmissions] = useState<PendingSubmission[]>([]);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  // Quick certificate issuance form
  const [certUserId, setCertUserId] = useState('');
  const [certTitle, setCertTitle] = useState('');

  const loadModerationQueues = useCallback(async () => {
    if (!supabase) return;
    const [orgRes, oppRes, projRes, subRes] = await Promise.all([
      supabase.from('organizations').select('id, name, org_type, verification_status').limit(20),
      supabase.from('opportunities').select('id, title, category, approval_status').limit(20),
      supabase.from('projects').select('id, title, user_id, verification_status').limit(20),
      supabase
        .from('challenge_submissions')
        .select('id, challenge_slug, project_title, review_status')
        .limit(20),
    ]);

    if (orgRes.data) setOrgs(orgRes.data as PendingOrg[]);
    if (oppRes.data) setOpps(oppRes.data as PendingOpp[]);
    if (projRes.data) setProjects(projRes.data as PendingProject[]);
    if (subRes.data) setSubmissions(subRes.data as PendingSubmission[]);
  }, []);

  useEffect(() => {
    loadModerationQueues();
  }, [loadModerationQueues]);

  const updateOrgStatus = async (id: string, status: 'approved' | 'rejected') => {
    if (!supabase || !user) return;
    const { error } = await supabase
      .from('organizations')
      .update({ verification_status: status, reviewed_by: user.id })
      .eq('id', id);
    if (error) {
      playCue('error');
      setStatusNote(error.message);
    } else {
      playCue('save');
      loadModerationQueues();
    }
  };

  const updateOppStatus = async (id: string, status: 'approved' | 'rejected') => {
    if (!supabase || !user) return;
    const { error } = await supabase
      .from('opportunities')
      .update({ approval_status: status, reviewed_by: user.id })
      .eq('id', id);
    if (error) {
      playCue('error');
      setStatusNote(error.message);
    } else {
      playCue('save');
      loadModerationQueues();
    }
  };

  const verifyProject = async (id: string) => {
    if (!supabase || !user) return;
    const { error } = await supabase
      .from('projects')
      .update({
        verification_status: 'verified',
        verified_by: user.id,
        verified_at: new Date().toISOString(),
      })
      .eq('id', id);
    if (error) {
      playCue('error');
      setStatusNote(error.message);
    } else {
      playCue('achieve');
      loadModerationQueues();
    }
  };

  const reviewSubmission = async (id: string, status: 'approved' | 'needs_revision') => {
    if (!supabase || !user) return;
    const { error } = await supabase
      .from('challenge_submissions')
      .update({ review_status: status, reviewed_by: user.id })
      .eq('id', id);
    if (error) {
      playCue('error');
      setStatusNote(error.message);
    } else {
      playCue('save');
      loadModerationQueues();
    }
  };

  const issueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user || !certUserId.trim() || certTitle.trim().length < 3) {
      playCue('error');
      setStatusNote('Provide a valid recipient UUID and certificate title.');
      return;
    }
    const code = `IUP-${Date.now().toString(36).toUpperCase()}`;
    const { error } = await supabase.from('certificates').insert({
      user_id: certUserId.trim(),
      title: certTitle.trim(),
      certificate_code: code,
      status: 'issued',
      issued_by: user.id,
      issued_at: new Date().toISOString(),
    });
    if (error) {
      playCue('error');
      setStatusNote(error.message);
    } else {
      playCue('achieve');
      setStatusNote(`Certificate issued (${code}).`);
      setCertUserId('');
      setCertTitle('');
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8657FF]/45 bg-[#8657FF]/15 px-3 py-1 font-mono-tech text-[11px] uppercase text-violet-700 dark:text-purple-200">
          <ShieldCheck className="h-3.5 w-3.5" />
          Protected Admin &amp; Verification Console
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-5xl">
          REVIEW, VERIFY &amp; ISSUE RECORDS.
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
          All mutations are protected by PostgreSQL Row Level Security (`public.is_admin()`).
          Ordinary users cannot self-verify records or issue certificates.
        </p>

        {statusNote && (
          <div className="mt-4 rounded-2xl border border-[#84CC16]/45 bg-[#C8FF45]/15 px-4 py-3 text-xs font-medium text-ink">
            {statusNote}
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Organizations Review */}
          <section className="surface-card rounded-3xl border p-6">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-sky-500" />
              <h2 className="font-display text-xl font-bold text-ink">
                Organization Submissions ({orgs.length})
              </h2>
            </div>
            <div className="mt-4 space-y-2.5">
              {orgs.length === 0 ? (
                <p className="text-xs text-ink-muted">No organizations queued.</p>
              ) : (
                orgs.map((o) => (
                  <div
                    key={o.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-theme surface-input p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="break-words font-bold text-ink">{o.name}</p>
                      <p className="font-mono-tech text-[10px] text-ink-muted">
                        {o.org_type} · {o.verification_status}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        onClick={() => updateOrgStatus(o.id, 'approved')}
                        aria-label="Approve organization"
                        className="rounded-full bg-[#C8FF45] p-1.5 text-[#080B18]"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => updateOrgStatus(o.id, 'rejected')}
                        aria-label="Reject organization"
                        className="rounded-full border border-theme p-1.5 text-rose-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Opportunity Approvals */}
          <section className="surface-card rounded-3xl border p-6">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-lime-accent" />
              <h2 className="font-display text-xl font-bold text-ink">
                Opportunity Moderation ({opps.length})
              </h2>
            </div>
            <div className="mt-4 space-y-2.5">
              {opps.length === 0 ? (
                <p className="text-xs text-ink-muted">No opportunities in table yet.</p>
              ) : (
                opps.map((op) => (
                  <div
                    key={op.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-theme surface-input p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="break-words font-bold text-ink">{op.title}</p>
                      <p className="font-mono-tech text-[10px] text-ink-muted">
                        {op.category} · {op.approval_status}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        onClick={() => updateOppStatus(op.id, 'approved')}
                        aria-label="Approve opportunity"
                        className="rounded-full bg-[#C8FF45] p-1.5 text-[#080B18]"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => updateOppStatus(op.id, 'rejected')}
                        aria-label="Reject opportunity"
                        className="rounded-full border border-theme p-1.5 text-rose-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Challenge Submissions Review */}
          <section className="surface-card rounded-3xl border p-6">
            <div className="flex items-center gap-2">
              <Swords className="h-5 w-5 text-[#8657FF]" />
              <h2 className="font-display text-xl font-bold text-ink">
                Challenge Submissions ({submissions.length})
              </h2>
            </div>
            <div className="mt-4 space-y-2.5">
              {submissions.length === 0 ? (
                <p className="text-xs text-ink-muted">No submissions queued.</p>
              ) : (
                submissions.map((s) => (
                  <div
                    key={s.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-theme surface-input p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="break-words font-bold text-ink">{s.project_title || s.challenge_slug}</p>
                      <p className="font-mono-tech text-[10px] text-ink-muted">
                        {s.review_status}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        onClick={() => reviewSubmission(s.id, 'approved')}
                        className="rounded-full bg-[#C8FF45] px-2.5 py-1 text-[10px] font-bold text-[#080B18]"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reviewSubmission(s.id, 'needs_revision')}
                        className="rounded-full border border-theme px-2.5 py-1 text-[10px] text-ink-secondary"
                      >
                        Revise
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Project Verification & Certificate Issuance */}
          <section className="surface-card rounded-3xl border p-6">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-lime-accent" />
              <h2 className="font-display text-xl font-bold text-ink">
                Verify Projects &amp; Issue Certificates
              </h2>
            </div>

            <div className="mt-4 space-y-2">
              {projects.slice(0, 5).map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-theme surface-input p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-ink">{p.title}</p>
                    <p className="font-mono-tech text-[10px] text-ink-muted">
                      {p.verification_status}
                    </p>
                  </div>
                  {p.verification_status !== 'verified' && (
                    <button
                      onClick={() => verifyProject(p.id)}
                      className="rounded-full bg-[#C8FF45] px-3 py-1 text-[10px] font-bold text-[#080B18]"
                    >
                      Verify
                    </button>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={issueCertificate} className="mt-5 space-y-2.5 border-t border-theme pt-4">
              <p className="font-mono-tech text-[10px] uppercase text-lime-accent">
                Issue Official Certificate
              </p>
              <input
                type="text"
                value={certUserId}
                onChange={(e) => setCertUserId(e.target.value)}
                placeholder="Recipient profile UUID"
                className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={certTitle}
                onChange={(e) => setCertTitle(e.target.value)}
                placeholder="Certificate title (e.g., University Immersion Cohort)"
                className="w-full rounded-xl border border-theme surface-input px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#8657FF] py-2 font-grotesk text-xs font-bold uppercase text-white"
              >
                Issue Verifiable Certificate
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};
