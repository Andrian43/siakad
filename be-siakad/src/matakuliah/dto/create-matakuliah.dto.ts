import { IsString, IsNumber, Length, IsIn } from 'class-validator';

export class CreateMatakuliahDto {
  @IsString({ message: 'Kode harus berupa teks' })
  @Length(8, 10, { message: 'Kode harus terdiri 8 hingga 10 karakter' })
  kode!: string;

  @IsString({ message: 'Nama tidak boleh kosong' })
  nama!: string;

  @IsNumber({}, { message: 'SKS harus berupa angka' })
  sks!: number;

  @IsString()
  @IsIn(['Ganjil', 'Genap'], {
    message: 'Semester harus Ganjil atau Genap',
  })
  semester!: string;

  @IsString({ message: 'Jurusan harus berupa teks' })
  jurusan!: string;
}
