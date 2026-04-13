import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'getTimeRemaining',
  standalone: true
})
export class GetTimeRemainingPipe implements PipeTransform {

  transform(endtime: string): string {
    const duration = Date.parse(endtime) - Date.parse((new Date()).toISOString());
    const years = Math.floor(duration / 3.154e+10);
    const durationMinusYears = duration - (years * 3.154e+10);
    const months = Math.floor(duration / 2.628e+9) % 12;
    const durationMinusMonths = durationMinusYears - (months * 2.628e+9);
    const days = Math.floor(durationMinusMonths / 8.64e+7);

    let result: string = '';

    if (years) {
      result += years + ' tahun ';
    }
    if (months) {
      result += months + ' bulan ';
    }
    if (days) {
      result += days + ' hari ';
    }
  
    return result;
  }

}
