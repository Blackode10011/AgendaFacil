export type Appointment = {
  id: string;
  visitor: string;
  school: string;
  date: string;
  time: string;
  status: 'Pendente' | 'Autorizado' | 'Cancelado';
};

export type HistoricalVisit = {
  id: string;
  date: string;
  school: string;
  status: 'Concluída' | 'Não Compareceu';
};

export type VisitFeedItem = {
  id: string;
  title: string;
  imageId: string;
  description: string;
};

// Helper to generate events for the next 30 days
const generateEvents = () => {
    const events = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        if (i % 4 === 0 || i % 7 === 1) { // Add some events on a semi-regular basis
            events.push(new Date(date.setHours(0, 0, 0, 0)));
        }
    }
    return events;
}

export const eventDays = generateEvents();


export const historicalVisits: HistoricalVisit[] = [
    { id: 'VIS-001', date: '2024-06-15', school: 'EMEB Luiz Lazzarin', status: 'Concluída' },
    { id: 'VIS-002', date: '2024-06-12', school: 'Colégio São Bento', status: 'Concluída' },
    { id: 'VIS-003', date: '2024-06-10', school: 'EEB Joaquim Ramos', status: 'Não Compareceu' },
    { id: 'VIS-004', date: '2024-06-05', school: 'Colégio Marista de Criciúma', status: 'Concluída' },
    { id: 'VIS-005', date: '2024-05-28', school: 'Satc', status: 'Concluída' },
];

export const visitFeed: VisitFeedItem[] = [
    { id: '1', title: 'Visita da Escola São Bento', imageId: 'feed1', description: 'Uma visita incrível com os alunos do Colégio São Bento explorando nossas instalações.' },
    { id: '2', title: 'Pequenos Exploradores no Parque', imageId: 'feed2', description: 'Crianças da EMEIEF Adolfo Back tiveram um dia de aprendizado e diversão ao ar livre.' },
    { id: '3', title: 'Dia de Ciência com a Satc', imageId: 'feed3', description: 'Alunos da Satc participaram de oficinas práticas e descobriram o fascinante mundo da tecnologia.' },
    { id: '4', title: 'Arquitetura e Inovação', imageId: 'feed4', description: 'Conheça o design do nosso novo prédio, um marco de sustentabilidade e modernidade.' },
    { id: '5', title: 'Feira de Ciências Anual', imageId: 'feed5', description: 'Jovens cientistas da EEB Rubens de Arruda Ramos apresentaram seus projetos inovadores.' },
    { id: '6', title: 'Maratona de Leitura', imageId: 'feed6', description: 'Incentivando a leitura, recebemos turmas do Colégio Leme para um dia imerso em livros.' },
];

export const appointments: Appointment[] = [
    { id: 'APT-101', visitor: 'João Silva (Professor)', school: 'Colégio Marista de Criciúma', date: '2024-07-28', time: '10:00', status: 'Pendente' },
    { id: 'APT-102', visitor: 'Maria Oliveira', school: 'EEB João Frassetto', date: '2024-07-29', time: '14:00', status: 'Autorizado' },
    { id: 'APT-103', visitor: 'Carlos Pereira', school: 'Satc', date: '2024-08-01', time: '09:00', status: 'Cancelado' },
    { id: 'APT-104', visitor: 'Ana Costa (Professora)', school: 'EMEB Luiz Lazzarin', date: '2024-08-02', time: '10:00', status: 'Autorizado' },
    { id: 'APT-105', visitor: 'Pedro Martins', school: 'Colégio São Bento', date: '2024-08-05', time: '15:00', status: 'Pendente' },
    { id: 'APT-106', visitor: 'Juliana Ferreira', school: 'Sesi Escola', date: '2024-08-05', time: '16:00', status: 'Autorizado' },
];

export const schools: string[] = [
  'EMEB Luiz Lazzarin',
  'EMEB Marechal Rondon',
  'EMEF Dionizio Milioli',
  'EMEF Filho do Mineiro',
  'EMEF Hercilio Amante',
  'EMEF Jorge da Cunha Carneiro',
  'EMEF José Rosso',
  'EMEF Judite Duarte de Oliveira',
  'EMEF Pe José Francisco Bertero',
  'EMEF Profª Lili Coelho',
  'EMEF Profº Francisco Skrabski',
  'EMEIEF Acácio Alfredo Villain',
  'Colégio Universitário Criciúma',
  'Colégio São Bento',
  'Colégio Marista de Criciúma',
  'Satc',
  'Colégio Leme',
  'Colégio Milenium',
  'Colégio Michel',
  'Sesi Escola',
];
