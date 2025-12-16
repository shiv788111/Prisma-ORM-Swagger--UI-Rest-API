
DROP INDEX "student_email_key";

-- AlterTable
ALTER TABLE "student" DROP CONSTRAINT "student_pkey",
DROP COLUMN "id",
DROP COLUMN "user_email",
ADD COLUMN     "email_id" TEXT NOT NULL,
ADD COLUMN     "user_id" SERIAL NOT NULL,
ADD CONSTRAINT "student_pkey" PRIMARY KEY ("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "student_email_id_key" ON "student"("email_id");
