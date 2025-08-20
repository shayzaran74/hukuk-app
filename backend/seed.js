const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Client = require('./models/Client');
const Case = require('./models/Case');
const Execution = require('./models/Execution');
const Consultancy = require('./models/Consultancy');
const FinancialTransaction = require('./models/FinancialTransaction');
const BankAccount = require('./models/BankAccount');
const Hearing = require('./models/Hearing');
const Notification = require('./models/Notification');
const Document = require('./models/Document');
const CalendarEvent = require('./models/CalendarEvent');
const AuditLog = require('./models/AuditLog');
const Setting = require('./models/Setting');
const Task = require('./models/Task');

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log('MongoDB bağlantısı başarılı');

        // Kullanıcı verileri
        const users = await User.insertMany([
            { email: 'avukat1@example.com', password: 'hashedpassword1', firstName: 'Ali', lastName: 'Yılmaz', role: 'avukat' },
            { email: 'asistan1@example.com', password: 'hashedpassword2', firstName: 'Ayşe', lastName: 'Demir', role: 'asistan' },
            { email: 'muhasebe1@example.com', password: 'hashedpassword3', firstName: 'Mehmet', lastName: 'Kaya', role: 'muhasebe' }
        ]);

        // Müvekkil verileri
        const clients = await Client.insertMany([
            { 
                digitNo: '25/1', 
                clientType: 'gerçek', 
                firstName: 'Ahmet', 
                lastName: 'Kara', 
                tcNo: '12345678901', 
                phone: '5551234567', 
                assignedLawyer: users[0]._id 
            },
            { 
                digitNo: '25/2', 
                clientType: 'tüzel', 
                companyName: 'XYZ Ltd.', 
                taxNo: '9876543210', 
                phone: '5557654321', 
                assignedLawyer: users[0]._id 
            }
        ]);

        // Dava verileri
        const cases = await Case.insertMany([
            { 
                caseNo: '2023/1', 
                title: 'Dava 1', 
                subject: 'İşçi Davası', 
                caseType: 'İş', 
                plaintiff: clients[0]._id, 
                assignedLawyer: users[0]._id,
                court: {
                    name: 'İş Mahkemesi',
                    type: 'İş',
                    fileNo: '12345',
                    caseYear: 2023
                }
            }
        ]);

        // İcra verileri
        const executions = await Execution.insertMany([
            { 
                executionNo: 'İcra-1', 
                executionType: 'genel', 
                creditor: clients[0]._id, 
                debtor: { 
                    name: 'Fatma', 
                    address: 'İstanbul', 
                    tcNo: '12345678902', 
                    taxNo: '1234567890' 
                },
                executionOffice: {
                    name: 'İcra Dairesi 1',
                    fileNo: '12345',
                    officialNo: '45678'
                },
                debt: {
                    principalAmount: 10000,
                    interest: {
                        rate: 5,
                        startDate: new Date(),
                        amount: 500
                    },
                    expenses: 1000,
                    totalAmount: 11000
                },
                currentStage: 'aktif',
                assignedLawyer: users[0]._id
            }
        ]);

        // Danışmanlık verileri
        const consultancies = await Consultancy.insertMany([
            { 
                title: 'Danışmanlık 1', 
                description: 'Hukuk danışmanlığı', 
                consultancyType: 'Hukuk', 
                client: clients[0]._id, 
                project: { 
                    startDate: new Date(), 
                    estimatedHours: 10 
                },
                assignedLawyer: users[0]._id // Burada assignedLawyer alanına bir değer ekliyoruz
            }
        ]);

        // Mali işlemler verileri
        const financialTransactions = await FinancialTransaction.insertMany([
            { 
                transactionNo: 'T001', 
                type: 'ucret', 
                direction: 'gelir', 
                client: clients[0]._id, 
                amount: 1000, 
                transactionDate: new Date() 
            }
        ]);

        // Banka hesapları verileri
        const bankAccounts = await BankAccount.insertMany([
            { 
                bankName: 'ABC Bankası', 
                accountName: 'Ana Hesap', 
                accountNo: '1234567890', 
                iban: 'TR123456789012345678901234' 
            }
        ]);

        // Duruşma verileri
        const hearings = await Hearing.insertMany([
            { 
                case: cases[0]._id, 
                hearingDate: new Date(), 
                courtroom: '1A' 
            }
        ]);

        // Bildirim verileri
        const notifications = await Notification.insertMany([
            { 
                recipient: users[0]._id, 
                title: 'Yeni Dava', 
                message: 'Yeni bir dava açıldı.', 
                type: 'info' 
            }
        ]);

        // Belge verileri
        const documents = await Document.insertMany([
            { 
                name: 'Belge 1', 
                fileType: 'pdf', 
                filePath: '/documents/belge1.pdf', 
                relatedTo: { model: 'Case', documentId: cases[0]._id },
                uploadedBy: users[0]._id, // Burada uploadedBy alanına bir değer ekliyoruz
                category: 'Hukuk', // Burada category alanına bir değer ekliyoruz
                fileName: 'belge1.pdf' // Burada fileName alanına bir değer ekliyoruz
            }
        ]);

        // Takvim etkinlikleri verileri
        const calendarEvents = await CalendarEvent.insertMany([
            { 
                title: 'Duruşma', 
                startDate: new Date(), 
                endDate: new Date(), 
                organizer: users[0]._id 
            }
        ]);

        console.log('Seed işlemi başarılı!');
    } catch (error) {
        console.error('Seed işlemi sırasında hata:', error);
    } finally {
        await mongoose.connection.close();
    }
};

seedDatabase();