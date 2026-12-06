import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { team, type TeamMemberWithText } from '@/config/team';

type TeamGridProps = {
  members?: readonly TeamMemberWithText[];
};

/** Cards with each team member: photo, name, role, qualifications and licence number. */
export function TeamGrid({ members = team }: TeamGridProps) {
  const { t } = useTranslation('team');
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((member) => (
        <li key={member.id}>
          <Card className="h-full">
            {member.photo && (
              <img
                src={member.photo}
                alt={member.name}
                width={400}
                height={400}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            )}
            <CardHeader>
              <CardTitle className="text-lg">
                <h3>{member.name}</h3>
              </CardTitle>
              <p className="text-sm font-medium text-primary">{t(`members.${member.id}.role`)}</p>
            </CardHeader>
            <CardContent className="space-y-2 text-base text-muted-foreground">
              <p>{t(`members.${member.id}.qualifications`)}</p>
              {member.licenseNumber && (
                <p className="text-sm">
                  {member.licenseBody
                    ? t('licenseWithBody', {
                        number: member.licenseNumber,
                        body: member.licenseBody,
                      })
                    : t('license', { number: member.licenseNumber })}
                </p>
              )}
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
